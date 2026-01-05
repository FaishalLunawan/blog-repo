// app/blog/page.tsx (update bagian PageInfo)
import { createSupabaseServerClient } from '@/lib/supabase/server'
import Advertisement from '@/components/organism/advertisement/Advertisement'
import PostOverlayCard from '@/components/molecules/card/PostOverlayCard'
import PostCard from '@/components/molecules/card/PostCard'
import PageInfo from '@/components/organism/pageInfo/PageInfo'

export const metadata = {
  title: 'Blog | Blog Pribadi',
  description: 'Daftar semua postingan blog pribadi',
}

export default async function BlogListing() {
  const supabase = await createSupabaseServerClient()
  
  try {
    // 1. Ambil semua posts yang published
    const { data: posts } = await supabase
      .from('posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false })

    // 2. Ambil featured post untuk PostOverlayCard (post terbaru)
    const { data: featuredPost } = await supabase
      .from('posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(1)
      .single()

    return (
      <main>
        <div className="container mx-auto px-4">
          {/* Page title info - DINAMIS */}
          <section>
            <PageInfo 
              title="All Blog Posts" 
              description="Semua tulisan terbaru dari blog pribadi saya"
              postCount={posts?.length || 0}
              showBreadcrumb={true}
              breadcrumbItems={[
                { label: 'Home', href: '/' },
                { label: 'Blog', isCurrent: true }
              ]}
            />
          </section>

          {/* Featured Post Banner */}
          {featuredPost && (
            <section className="my-12">
              {/* <PostOverlayCard post={featuredPost} /> */}
            </section>
          )}

          {/* All posts grid */}
          <section className="my-20">
            {posts && posts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
                
                {/* Load More Button */}
                {posts.length >= 9 && (
                  <div className="flex items-center justify-center w-full mt-8">
                    <button className="btn btn-outline btn-secondary font-work px-5 text-base font-medium">
                      Load More
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Belum Ada Postingan
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Tidak ada postingan yang dipublikasikan saat ini.
                </p>
              </div>
            )}
          </section>

          {/* Advertisement component */}
          <section className="mb-24">
            <Advertisement />
          </section>
        </div>
      </main>
    )
  } catch (error) {
    console.error('Error in BlogListing:', error)
    return (
      <main>
        <div className="container mx-auto px-4 py-12">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-red-700 font-bold text-xl mb-2">Error Loading Blog Posts</h2>
            <p className="text-red-600">
              Terjadi kesalahan saat mengambil data postingan. Coba refresh halaman.
            </p>
          </div>
        </div>
      </main>
    )
  }
}