package domain

import "encoding/json"

type Address struct {
	Address    string `json:"address" db:"address"`       // колонка address_address
	City       string `json:"city" db:"city"`             // колонка address_city
	State      string `json:"state" db:"state"`           // колонка address_state
	PostalCode string `json:"postalCode" db:"postalCode"` // колонка address_postalCode
	Country    string `json:"country" db:"country"`       // колонка address_country
}
type User struct {
	ID         int             `json:"id" db:"id"`
	FirstName  string          `json:"firstName" db:"firstName"`
	LastName   string          `json:"lastName" db:"lastName"`
	MaidenName string          `json:"maidenName" db:"maidenName"`
	Age        int             `json:"age" db:"age"`
	Gender     string          `json:"gender" db:"gender"`
	Phone      string          `json:"phone" db:"phone"`
	Email      string          `json:"email" db:"email"`
	Height     float64         `json:"height" db:"height"`
	Weight     float64         `json:"weight" db:"weight"`
	Image      string          `json:"image" db:"image"`
	Address    Address         `json:"address" db:"address"` // добавлен тег db
	Extra      json.RawMessage `json:"extra,omitempty" db:"extra"`
	UpdatedAt  string          `json:"updated_at" db:"updated_at"`
}
