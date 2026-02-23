import React, { useState, useEffect, useRef } from 'react';

const COLUMN_NAMES = [
  { key: 'lastName', label: 'Фамилия', sortable: true },
  { key: 'firstName', label: 'Имя', sortable: false },
  { key: 'maidenName', label: 'Отчество', sortable: false },
  { key: 'age', label: 'Возраст', sortable: true },
  { key: 'gender', label: 'Пол', sortable: true },
  { key: 'phone', label: 'Телефон', sortable: true },
  { key: 'email', label: 'Email', sortable: false },
  { key: 'country', label: 'Страна', sortable: false },
  { key: 'city', label: 'Город', sortable: false },
];

const INITIAL_WIDTHS = {
  lastName: 150,
  firstName: 150,
  maidenName: 150,
  age: 80,
  gender: 100,
  phone: 150,
  email: 200,
  country: 120,
  city: 120,
};

const UsersTable = ({ users, sortField, sortOrder, onSort, onRowClick }) => {
  const [colWidths, setColWidths] = useState(INITIAL_WIDTHS);
  const resizeRef = useRef({
    active: false,
    currentCol: null,
    startX: 0,
    startWidth: 0,
  });

  const getSortIcon = (field) => {
    if (sortField !== field) return '';
    return sortOrder === 'asc' ? ' ▲' : ' ▼';
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!resizeRef.current.active) return;
      const { currentCol, startX, startWidth } = resizeRef.current;
      const newWidth = Math.max(50, startWidth + (e.clientX - startX));
      setColWidths((prev) => ({ ...prev, [currentCol]: newWidth }));
    };

    const handleMouseUp = () => {
      resizeRef.current.active = false;
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const startResize = (col, e) => {
    e.preventDefault();
    resizeRef.current = {
      active: true,
      currentCol: col,
      startX: e.clientX,
      startWidth: colWidths[col],
    };
  };

  const formatCell = (user, key) => {
    if (key === 'gender') {
      return user.gender === 'male' ? 'Мужской' : user.gender === 'female' ? 'Женский' : user.gender;
    }
    if (key === 'country' || key === 'city') {
      return user.address?.[key] || '';
    }
    return user[key] || '';
  };

  return (
    <table className="users-table" style={{ tableLayout: 'fixed' }}>
      <thead>
        <tr>
          {COLUMN_NAMES.map((col) => (
            <th
              key={col.key}
              style={{ width: colWidths[col.key] }}
              onClick={col.sortable ? () => onSort(col.key) : undefined}
              className={sortField === col.key ? 'sorted' : ''}
            >
              {col.label}
              {col.sortable && getSortIcon(col.key)}
              <div
                className="resizer"
                onMouseDown={(e) => startResize(col.key, e)}
              />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan={COLUMN_NAMES.length} style={{ textAlign: 'center', padding: '20px' }}>
              Нет данных
            </td>
          </tr>
        ) : (
          users.map((user) => (
            <tr key={user.id} onClick={() => onRowClick(user)}>
              {COLUMN_NAMES.map((col) => (
                <td key={col.key}>{formatCell(user, col.key)}</td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default UsersTable;