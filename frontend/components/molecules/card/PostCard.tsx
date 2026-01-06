// components/molecules/card/PostCard.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import React from 'react'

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

  // Fungsi untuk mendapatkan placeholder jika gambar tidak ada
  const getImageUrl = () => {
    if (post.featured_image) {
      // Jika gambar dari Supabase Storage
      if (post.featured_image.includes('supabase.co')) {
        return post.featured_image
      }
      // Jika external URL
      return post.featured_image
    }
    // Placeholder dengan judul
    return `https://placehold.co/600x400/3b82f6/ffffff?text=${encodeURIComponent(post.title.substring(0, 30))}`
  }

  return (
    <article className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Gambar dari Supabase */}
      <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
        <div className="relative w-full h-48">
          <Image
            src={getImageUrl()}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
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
        <h3 className="mb-2">
          <Link
            href={`/blog/${post.slug}`}
            className="text-lg font-bold text-gray-900 dark:text-white hover:text-primary transition-colors line-clamp-2"
          >
            {post.title}
          </Link>
        </h3>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
            {post.excerpt}
          </p>
        )}

        {/* Metadata */}
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>{post.author_name || 'Penulis'}</span>
          <span>{formatDate(post.published_at)}</span>
        </div>
      </div>
    </article>
  )
}

export default PostCard