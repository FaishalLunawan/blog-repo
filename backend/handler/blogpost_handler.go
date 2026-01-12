package handler

import (
	"blog-repo/backend/dto"
	"blog-repo/backend/model"
	"blog-repo/backend/service"
	"net/http"

	"github.com/gin-gonic/gin"
)

type BlogPostHandler struct {
	service *service.BlogPostService
}

func NewBlogPostHandler(s *service.BlogPostService) *BlogPostHandler {
	return &BlogPostHandler{service: s}
}

func (h *BlogPostHandler) GetBlogPosts(c *gin.Context) {
	blogPosts, err := h.service.GetAll()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, blogPosts)
}

func (h *BlogPostHandler) CreateBlogPost(c *gin.Context) {
	var req dto.CreateBlogPostRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid input format",
		})
		return
	}

	if req.Title == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Title must not be empty",
		})
		return
	}

	blogPost := model.BlogPost{
		Title:  req.Title,
		Slug:    req.Slug,
		Content: req.Content,
		FeaturedImage: req.FeaturedImage,
	}

	if err := h.service.Create(&blogPost); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, blogPost)
}

