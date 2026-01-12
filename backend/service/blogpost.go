package service

import (
	"blog-repo/backend/model"
	"blog-repo/backend/repository"
	"errors"
	"strings"
)

type BlogPostService struct {
	repo *repository.BlogPostRepository
}

func NewBlogPostService(repo *repository.BlogPostRepository) *BlogPostService {
	return &BlogPostService{repo}
}

func (s *BlogPostService) GetAll() ([]model.BlogPost, error) {
	return s.repo.FindAll()
}

func (s *BlogPostService) Create(bp *model.BlogPost) error {
	err := s.repo.Create(bp)
	if err != nil {
		if strings.Contains(err.Error(), "duplicate key") {
			return errors.New("blog post already exists")
		}
		return err
	}
	return nil
}

