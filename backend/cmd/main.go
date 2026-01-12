package main

import (
	"time"

	"blog-repo/backend/config"
	"blog-repo/backend/handler"
	"blog-repo/backend/model"
	"blog-repo/backend/repository"
	"blog-repo/backend/routes"
	"blog-repo/backend/service"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/go-openapi/runtime/middleware"

)

func main() {

	db := config.ConnectDB()

	db.AutoMigrate(&model.BlogPost{})

	blogPostRepo := repository.NewBlogPostRepository(db)

	blogPostService := service.NewBlogPostService(blogPostRepo)

	blogPostHandler := handler.NewBlogPostHandler(blogPostService)

	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000", "http://localhost:8080"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH", "HEAD"},
		AllowHeaders:     []string{"*"},
		ExposeHeaders:    []string{"Content-Length", "Content-Type", "Authorization"},
		AllowCredentials: true,
		AllowOriginFunc: func(origin string) bool {
			return true
		},
		MaxAge: 12 * time.Hour,
	}))

	swaggerUIOpts := middleware.SwaggerUIOpts{
		SpecURL: "/swagger.yml",
		Path:    "docs",
	}
	swaggerUIHandler := middleware.SwaggerUI(swaggerUIOpts, nil)
	// Route for Swagger UI
	r.GET("/docs", func(c *gin.Context) {
		swaggerUIHandler.ServeHTTP(c.Writer, c.Request)
	})
	routes.Setup(r, blogPostHandler)

	r.GET("/api/health", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"status":  "ok",
			"message": "API is running",
		})
	})

	r.Run(":8080")
}

