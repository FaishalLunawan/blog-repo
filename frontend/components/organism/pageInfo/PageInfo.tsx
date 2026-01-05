// components/organism/pageInfo/PageInfo.tsx
'use client'

import Link from 'next/link'
import React from 'react'

interface PageInfoProps {
  title?: string
  description?: string
  postCount?: number
  showBreadcrumb?: boolean
  breadcrumbItems?: Array<{
    label: string
    href?: string
    isCurrent?: boolean
  }>
}

const PageInfo = ({ 
  title = "Blog Posts", 
  description,
  postCount,
  showBreadcrumb = true,
  breadcrumbItems
}: PageInfoProps) => {
  
  // Default breadcrumb untuk halaman blog
  const defaultBreadcrumb = [
    { label: 'Home', href: '/' },
    { label: 'Blog', isCurrent: true }
  ]

  const items = breadcrumbItems || defaultBreadcrumb

  return (
    <div className="py-8 bg-base-100 text-center font-work">
      {/* Page Title */}
      <h1 className="text-base-content text-3xl md:text-4xl font-bold mb-3">
        {title}
      </h1>

      {/* Description */}
      {description && (
        <p className="text-base-content/70 text-lg max-w-2xl mx-auto mb-2">
          {description}
        </p>
      )}

      {/* Post Count (jika ada) */}
      {postCount !== undefined && (
        <p className="text-base-content/60 font-medium mb-4">
          {postCount} {postCount === 1 ? 'postingan' : 'postingan'} ditemukan
        </p>
      )}

      {/* Breadcrumb Navigation */}
      {showBreadcrumb && (
        <nav className="text-base breadcrumbs text-base-content/80 font-work mt-2 flex items-center justify-center">
          <ul className="flex items-center space-x-2">
            {items.map((item, index) => (
              <li key={index} className="flex items-center">
                {item.href && !item.isCurrent ? (
                  <Link
                    href={item.href}
                    className="hover:text-primary transition hover:duration-300 font-medium text-base hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={`${item.isCurrent ? 'text-base-content font-semibold' : 'text-base-content/60 font-normal'} text-base`}>
                    {item.label}
                  </span>
                )}
                
                {/* Separator (kecuali untuk item terakhir) */}
                {index < items.length - 1 && (
                  <span className="mx-2 text-base-content/40">/</span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}

export default PageInfo