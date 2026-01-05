// components/molecules/card/PostCard.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import React from 'react'

// Definisikan interface
interface PostCardProps {
  post: {
    id: string
    title: string
    slug: string
    excerpt?: string
    featured_image?: string
    published_at?: string
    author_name?: string
    tags?: string[]
    views?: number
  }
}

const PostCard = ({ post }: PostCardProps) => {
  // Format tanggal
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Draft'
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  // Ambil tag pertama jika ada
  const firstTag = post.tags && post.tags.length > 0 ? post.tags[0] : null

  return (
    <article className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Gambar */}
      <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
        <div className="relative w-full h-48">
          <Image
            src={post.featured_image || `/api/placeholder/360/240?text=${encodeURIComponent(post.title)}`}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Tag overlay */}
          {firstTag && (
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 bg-primary text-white text-xs rounded-full">
                {firstTag}
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* Konten */}
      <div className="p-5">
        {/* Judul */}
        <h3 className="mb-3">
          <Link
            href={`/blog/${post.slug}`}
            className="text-lg font-bold text-gray-900 dark:text-white hover:text-primary dark:hover:text-primary transition-colors line-clamp-2"
          >
            {post.title}
          </Link>
        </h3>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
            {post.excerpt}
          </p>
        )}

        {/* Metadata */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2">
            {/* Author avatar mini */}
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary to-blue-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">
                {post.author_name?.charAt(0) || 'A'}
              </span>
            </div>
            <span>{post.author_name || 'Anda'}</span>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Views (jika ada) */}
            {post.views !== undefined && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {post.views}
              </span>
            )}
            
            {/* Date */}
            <span>{formatDate(post.published_at)}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default PostCard