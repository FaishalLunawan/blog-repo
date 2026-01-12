package model
import "time"

type BlogPost struct {
	ID        uint    `gorm:"primaryKey;autoIncrement"`
	Title     string  `gorm:"uniqueIndex;not null"`
	Slug      string  `gorm:"uniqueIndex;not null"`
	Content   string  `gorm:"type:text;not null"`
	FeaturedImage string `gorm:"type:text;not null"`
	PublishedAt time.Time `gorm:"not null;default:current_timestamp;autoCreateTime"`
	UpdatedAt time.Time `gorm:"not null;default:current_timestamp;autoUpdateTime"`
}

type CreateBlogPostRequest struct {
	Title     string  `gorm:"uniqueIndex;not null"`
	Slug      string  `gorm:"uniqueIndex;not null"`
	Content   string  `gorm:"type:text;not null"`
	FeaturedImage string `gorm:"type:text;not null"`
}

