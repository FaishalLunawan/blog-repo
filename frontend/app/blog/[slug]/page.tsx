// app/blog/[slug]/page.tsx
import { createSupabaseServerClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import PageInfo from '@/components/organism/pageInfo/PageInfo'
import React from 'react'

// Generate metadata dinamis
export async function generateMetadata({ 
  params 
}: { 
  params: { slug: string } 
}) {
  const supabase = await createSupabaseServerClient()
  
  const { data: post } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', params.slug)
    .eq('status', 'published')
    .single()

  return {
    title: `${post?.title || 'Post Not Found'} | Blog Pribadi`,
    description: post?.excerpt || 'Artikel blog pribadi',
    openGraph: {
      title: post?.title,
      description: post?.excerpt,
      images: [post?.featured_image || '/default-og.jpg'],
    },
  }
}

export default async function SinglePost({ 
  params 
}: { 
  params: { slug: string } 
}) {
  const supabase = await createSupabaseServerClient()
  
  try {
    // Ambil post berdasarkan slug
    const { data: post, error } = await supabase
      .from('posts')
      .select('*')
      .eq('slug', params.slug)
      .eq('status', 'published')
      .single()

    // Jika tidak ditemukan
    if (error || !post) {
      notFound()
    }

    // Update view count
    await supabase
      .from('posts')
      .update({ views: (post.views || 0) + 1 })
      .eq('id', post.id)

    // Ambil settings untuk author info
    const { data: settings } = await supabase
      .from('blog_settings')
      .select('*')
      .single()

    // Format tanggal
    const formatDate = (dateString?: string) => {
      if (!dateString) return ''
      return new Date(dateString).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }

    // Parse tags jika ada
    const tags = Array.isArray(post.tags) ? post.tags : []

    return (
      <main>
        {/* PageInfo dengan breadcrumb */}
        <section>
          <PageInfo 
            title={post.title}
            description={`Diposting oleh ${post.author_name || settings?.author_name || 'Author'} • ${formatDate(post.published_at)}`}
            breadcrumbItems={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: post.title, isCurrent: true }
            ]}
          />
        </section>

        {/* Konten Artikel */}
        <section>
          <div className="container mx-auto px-4 md:px-0 w-full md:w-10/12 lg:w-5/12 font-work">
            {/* Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {tags.map((tag: string, index: number) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-md font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Featured Image */}
            {post.featured_image && (
              <div className="mt-8 rounded-xl overflow-hidden">
                <div className="relative w-full h-64 md:h-96">
                  <Image
                    src={post.featured_image}
                    alt={post.title}
                    fill
                    className="object-cover rounded-xl"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority
                  />
                </div>
              </div>
            )}

            {/* Artikel Content */}
            <div className="font-serif mt-8">
              {/* Render konten HTML dari Supabase */}
              {post.content ? (
                <div 
                  className="prose prose-lg max-w-none dark:prose-invert"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              ) : (
                // Fallback jika konten masih text biasa
                <div className="space-y-6">
                  {post.excerpt && (
                    <p className="text-xl leading-8 text-base-content/80">
                      {post.excerpt}
                    </p>
                  )}
                  
                  <p className="text-xl leading-8 text-base-content/80">
                    Artikel ini sedang dalam proses penulisan. Silakan check back later!
                  </p>
                </div>
              )}

              {/* Advertisement Box */}
              <div className="flex items-center justify-center my-12 font-work">
                <div className="py-8 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 text-center rounded-xl w-full">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Advertisement</p>
                  <h6 className="text-xl font-semibold leading-[24px] mt-2 text-gray-900 dark:text-white">
                    Space for AdSense
                  </h6>
                  <p className="text-lg leading-[26px] text-gray-600 dark:text-gray-300">
                    750×100
                  </p>
                  <div className="mt-4 h-20 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-lg flex items-center justify-center">
                    <span className="text-gray-400">Ad Placement</span>
                  </div>
                </div>
              </div>

              {/* Article Stats */}
              <div className="flex items-center justify-between mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {post.views || 0} views
                  </span>
                  
                  {post.read_time && (
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {post.read_time} min read
                    </span>
                  )}
                </div>

                {/* Share Buttons */}
                <div className="flex items-center gap-3">
                  <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                    </svg>
                  </button>
                  <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7.172 2.828l-4.242 4.242 2.122 2.122 4.242-4.242-2.122-2.122zm14.142 0l-2.122 2.122 4.242 4.242 2.122-2.122-4.242-4.242zm-14.142 14.142l-4.242 4.242 2.122 2.122 4.242-4.242-2.122-2.122zm14.142 0l-2.122 2.122 4.242 4.242 2.122-2.122-4.242-4.242zm-8.484-9.9l-2.122 2.122 9.9 9.9 2.122-2.122-9.9-9.9z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Author Bio */}
              <div className="mt-12 p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-blue-500 flex items-center justify-center">
                    <span className="text-white text-xl font-bold">
                      {post.author_name?.charAt(0) || settings?.author_name?.charAt(0) || 'A'}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                      {post.author_name || settings?.author_name || 'Author'}
                    </h4>
                    {settings?.author_bio && (
                      <p className="text-gray-600 dark:text-gray-300 mt-2">
                        {settings.author_bio}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    )
  } catch (error) {
    console.error('Error loading post:', error)
    notFound()
  }
}