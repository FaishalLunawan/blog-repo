package repository

import (
	"blog-repo/backend/model"

	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

type BlogPostRepository struct {
	db *gorm.DB
}

func NewBlogPostRepository(db *gorm.DB) *BlogPostRepository {
	return &BlogPostRepository{db}
}

func (r *BlogPostRepository) Create(bp *model.BlogPost) error {
	return r.db.Clauses(clause.Returning{}).Create(bp).Error
}

func (r *BlogPostRepository) FindAll() ([]model.BlogPost, error) {
	var blogPosts []model.BlogPost
	return blogPosts, r.db.Find(&blogPosts).Error
}

func (r *BlogPostRepository) FindByIDForUpdate(
	tx *gorm.DB,
	id uint,
) (*model.BlogPost, error) {

	var blogPost model.BlogPost
	err := tx.Clauses(clause.Locking{Strength: "UPDATE"}).
		First(&blogPost, id).Error

	if err != nil {
		return nil, err
	}

	return &blogPost, nil
}

