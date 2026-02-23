package repository

import (
    "context"
    "database/sql"
    "fmt"
    "g/internal/domain"
)

type UserRepositoryViaSQLite struct {
    db *sql.DB
}

func NewUserRepository(db *sql.DB) *UserRepositoryViaSQLite {
    return &UserRepositoryViaSQLite{db: db}
}

func (r *UserRepositoryViaSQLite) GetUsers(ctx context.Context, limit, offset int, gender, sortBy, order string) ([]*domain.User, int, error) {
    // Подсчёт общего количества
    countQuery := "SELECT COUNT(*) FROM users"
    var countArgs []interface{}
    if gender != "" {
        countQuery += " WHERE gender = ?"
        countArgs = append(countArgs, gender)
    }

    var total int
    err := r.db.QueryRowContext(ctx, countQuery, countArgs...).Scan(&total)
    if err != nil {
        return nil, 0, fmt.Errorf("count users: %w", err)
    }

    // Формирование основного запроса
    query := "SELECT * FROM users"
    var args []interface{}
    if gender != "" {
        query += " WHERE gender = ?"
        args = append(args, gender)
    }

    // Сортировка (только по разрешённым полям)
    allowedSort := map[string]bool{"lastName": true, "firstName": true, "age": true, "gender": true, "phone": true}
    if sortBy != "" && order != "" && allowedSort[sortBy] {
        query += fmt.Sprintf(" ORDER BY %s %s", sortBy, order)
    }

    query += " LIMIT ? OFFSET ?"
    args = append(args, limit, offset)

    rows, err := r.db.QueryContext(ctx, query, args...)
    if err != nil {
        return nil, 0, fmt.Errorf("query users: %w", err)
    }
    defer rows.Close()

    var users []*domain.User
    for rows.Next() {
        var u domain.User
        var addr domain.Address
        var extra []byte

        // Сканирование в порядке колонок таблицы (как в Python-скрипте)
        err := rows.Scan(
            &u.ID,
            &u.FirstName,
            &u.LastName,
            &u.MaidenName,
            &u.Age,
            &u.Gender,
            &u.Phone,
            &u.Email,
            &u.Height,
            &u.Weight,
            &u.Image,
            &addr.Address,
            &addr.City,
            &addr.State,
            &addr.PostalCode,
            &addr.Country,
            &extra,
            &u.UpdatedAt,
        )
        if err != nil {
            return nil, 0, fmt.Errorf("scan user: %w", err)
        }
        u.Address = addr
        u.Extra = extra
        users = append(users, &u)
    }
    if err = rows.Err(); err != nil {
        return nil, 0, fmt.Errorf("rows iteration: %w", err)
    }

    return users, total, nil
}

func (r *UserRepositoryViaSQLite) SearchUsers(ctx context.Context, queryStr string, limit, offset int) ([]*domain.User, int, error) {
    pattern := "%" + queryStr + "%"

    // Подсчёт общего количества найденных записей
    countQuery := `
        SELECT COUNT(*) FROM users
        WHERE firstName LIKE ? OR lastName LIKE ? OR email LIKE ? OR address_country LIKE ?
    `
    var total int
    err := r.db.QueryRowContext(ctx, countQuery, pattern, pattern, pattern, pattern).Scan(&total)
    if err != nil {
        return nil, 0, fmt.Errorf("count search: %w", err)
    }

    // Поиск с пагинацией
    selectQuery := `
        SELECT * FROM users
        WHERE firstName LIKE ? OR lastName LIKE ? OR email LIKE ? OR address_country LIKE ?
        ORDER BY lastName, firstName
        LIMIT ? OFFSET ?
    `
    args := []interface{}{pattern, pattern, pattern, pattern, limit, offset}
    rows, err := r.db.QueryContext(ctx, selectQuery, args...)
    if err != nil {
        return nil, 0, fmt.Errorf("search query: %w", err)
    }
    defer rows.Close()

    var users []*domain.User
    for rows.Next() {
        var u domain.User
        var addr domain.Address
        var extra []byte

        err := rows.Scan(
            &u.ID,
            &u.FirstName,
            &u.LastName,
            &u.MaidenName,
            &u.Age,
            &u.Gender,
            &u.Phone,
            &u.Email,
            &u.Height,
            &u.Weight,
            &u.Image,
            &addr.Address,
            &addr.City,
            &addr.State,
            &addr.PostalCode,
            &addr.Country,
            &extra,
            &u.UpdatedAt,
        )
        if err != nil {
            return nil, 0, fmt.Errorf("scan search result: %w", err)
        }
        u.Address = addr
        u.Extra = extra
        users = append(users, &u)
    }
    if err = rows.Err(); err != nil {
        return nil, 0, fmt.Errorf("rows iteration search: %w", err)
    }

    return users, total, nil
}