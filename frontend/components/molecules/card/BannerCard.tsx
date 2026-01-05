// components/molecules/card/BannerCard.tsx
'use client'

import Link from 'next/link'
import Image from 'next/image'
import React from 'react'

// Definisikan tipe data yang tepat
interface PostType {
  id: string
  title: string
  slug: string
  excerpt?: string
  featured_image?: string
  published_at?: string
}

interface SettingsType {
  blog_name?: string
  author_name?: string
}

interface BannerCardProps {
  post: PostType | null
  settings: SettingsType
}

const BannerCard = ({ post, settings }: BannerCardProps) => {
  // Format tanggal
  const formatDate = (dateString?: string) => {
    if (!dateString) return ''
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Jika tidak ada post, tampilkan placeholder
  if (!post) {
    return (
      <div className="relative rounded-xl font-work mb-24">
        {/* Placeholder image */}
        <div className="w-full h-[400px] md:h-[600px] bg-gradient-to-r from-gray-200 to-gray-300 rounded-xl animate-pulse" />
        
        {/* Placeholder content */}
        <div className="absolute -bottom-16 left-4 md:left-14 rounded-xl p-4 md:p-10 bg-white dark:bg-gray-800 w-10/12 md:w-7/12 lg:w-6/12 shadow-xl">
          <div className="w-32 h-6 bg-gray-300 rounded-md mb-4 animate-pulse" />
          <div className="h-8 bg-gray-300 rounded mb-2 animate-pulse" />
          <div className="h-8 bg-gray-300 rounded mb-6 animate-pulse" />
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gray-300 rounded-full animate-pulse" />
              <div className="w-40 h-4 bg-gray-300 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative rounded-xl font-work mb-24 group">
      {/* Gambar Banner */}
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative w-full h-[400px] md:h-[600px] rounded-xl overflow-hidden">
          <Image
            src={post.featured_image || '/images/default-banner.jpg'}
            alt={post.title}
            fill
            className="object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
            sizes="100vw"
            priority
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
        </div>
      </Link>

      {/* Konten Overlay */}
      <div className="absolute -bottom-16 left-4 md:left-14 rounded-xl p-4 md:p-10 bg-white dark:bg-gray-800 w-10/12 md:w-7/12 lg:w-6/12 shadow-xl">
        {/* Category/Tag */}
        <div className="w-fit text-white px-3 py-1.5 bg-primary text-xs md:text-sm rounded-md mb-4 font-medium">
          Featured
        </div>
        
        {/* Judul */}
        <h3 className="mb-4">
          <Link
            href={`/blog/${post.slug}`}
            className="text-gray-900 dark:text-white font-bold text-xl md:text-2xl lg:text-4xl leading-tight hover:text-primary dark:hover:text-primary transition-colors line-clamp-2"
          >
            {post.title}
          </Link>
        </h3>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-2">
            {post.excerpt}
          </p>
        )}

        {/* Author & Date */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="avatar">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-primary to-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {settings?.author_name?.charAt(0) || 'A'}
                </span>
              </div>
            </div>
            
            {/* Author Name */}
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {settings?.author_name || 'Author'}
              </p>
              {post.published_at && (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {formatDate(post.published_at)}
                </p>
              )}
            </div>
          </div>

          {/* Read More Button */}
          <Link
            href={`/blog/${post.slug}`}
            className="ml-auto text-primary hover:text-primary/80 font-medium flex items-center gap-2 group/readmore"
          >
            Read More
            <svg 
              className="w-4 h-4 group-hover/readmore:translate-x-1 transition-transform"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BannerCard