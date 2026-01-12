package dto

type CreateBlogPostRequest struct {
	Title     string  `json:"title" binding:"required"`
	Slug      string  `json:"slug" binding:"required"`
	Content   string  `json:"content" binding:"required"`
	FeaturedImage string `json:"featured_image" binding:"required"`
}

