package routes

import (
	"blog-repo/backend/handler"

	"github.com/gin-gonic/gin"
)

func Setup(
	r *gin.Engine,
	blogPostHandler *handler.BlogPostHandler,
) {
	api := r.Group("/api")
	{
		api.GET("/blogposts", blogPostHandler.GetBlogPosts)
		api.POST("/blogposts", blogPostHandler.CreateBlogPost)
	}
}

