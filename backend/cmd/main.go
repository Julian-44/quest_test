package main

import (
	"database/sql"
	"g/internal/handler"
	"g/internal/repository"
	"log"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	_ "github.com/mattn/go-sqlite3"
)

func main() {
	db, err := sql.Open("sqlite3", "users.db") // должно совпадать с именем файла БД
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	userRepo := repository.NewUserRepository(db)
	userHand := handler.NewUserHandler(userRepo)

	r := gin.Default()

	// CORS для React
	r.Use(cors.Default())

	r.GET("/users", userHand.ListUsers)
	r.GET("/users/search", userHand.SearchUsers)

	if err := r.Run(":8080"); err != nil {
		log.Fatal(err)
	}
}
