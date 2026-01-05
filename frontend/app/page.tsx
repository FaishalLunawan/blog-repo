// app/page.tsx
import Advertisement from '@/components/organism/advertisement/Advertisement'
import BannerCard from '@/components/molecules/card/BannerCard'
import PostCard from '@/components/molecules/card/PostCard'
import Link from 'next/link'
import { createSupabaseServerClient } from '@/lib/supabase/server'

export const metadata = {
  title: 'Home | Blog Pribadi',
  description: 'Blog pribadi tentang teknologi dan pengembangan web',
}

export default async function Home() {
  const supabase = await createSupabaseServerClient()
  
  try {
    // 1. Ambil featured post untuk banner (post terbaru)
    const { data: featuredPost } = await supabase
      .from('posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(1)
      .single()

    // 2. Ambil 9 post terbaru untuk grid
    const { data: latestPosts } = await supabase
      .from('posts')
      .select('*')
      .eq('status', 'published')
      .order('published_at', { ascending: false })
      .limit(9)

    // 3. Ambil data settings
    const { data: settings } = await supabase
      .from('blog_settings')
      .select('*')
      .single()

    return (
      <main className="container mx-auto px-4 md:px-10">
        {/* Banner Component */}
        <section>
          <BannerCard 
            post={featuredPost || null} 
            settings={settings || { blog_name: 'Blog Saya', author_name: 'Anda' }} 
          />
        </section>

        {/* Advertisement Component */}
        <section className="pt-12">
          <Advertisement />
        </section>

        {/* Latest Post Section */}
        <section className="my-20">
          <h3 className="text-base-content font-bold text-2xl mb-8 font-work leading-8">
            Latest Post
          </h3>
          
          {latestPosts && latestPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {latestPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
              
              {latestPosts.length >= 9 && (
                <div className="flex items-center justify-center w-full mt-8">
                  <Link
                    href="/blog"
                    className="btn btn-outline btn-secondary text-secondary-content/60 font-work font-medium text-base"
                  >
                    View All Post
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">Belum ada postingan yang dipublikasikan.</p>
              <p className="text-sm text-gray-400 mt-2">
                Tambahkan postingan di Supabase Dashboard dengan status "published"
              </p>
            </div>
          )}
        </section>

        {/* Advertisement Component */}
        <section className="mb-24">
          <Advertisement />
        </section>
      </main>
    )
  } catch (error) {
    console.error('Error fetching data:', error)
    return (
      <main className="container mx-auto px-4 md:px-10 py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-red-700 font-bold text-xl mb-2">Error Loading Data</h2>
          <p className="text-red-600">Terjadi kesalahan saat mengambil data dari database.</p>
          <p className="text-red-600 text-sm mt-2">
            Pastikan Supabase sudah terhubung dan tabel posts ada.
          </p>
        </div>
      </main>
    )
  }
}