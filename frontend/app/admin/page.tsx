// app/admin/page.tsx - DaisyUI Version
'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Post {
  id: string
  title: string
  slug: string
  status: 'draft' | 'published'
  published_at: string
  views: number
  created_at: string
  featured_image?: string
}

export default function AdminDashboard() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    checkUser()
    fetchPosts()
  }, [])

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      router.push('/login')
    } else {
      setUser(session.user)
    }
  }

  const fetchPosts = async () => {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching posts:', error)
    } else {
      setPosts(data || [])
    }
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return

    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Error deleting post: ' + error.message)
    } else {
      setPosts(posts.filter(post => post.id !== id))
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-100">
      {/* Navbar */}
      <div className="sticky top-0 z-50 bg-base-100 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="navbar">
            <div className="navbar-start">
              <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                  </svg>
                </div>
                <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                  <li><Link href="/admin">Dashboard</Link></li>
                  <li><Link href="/admin/create">Create Post</Link></li>
                </ul>
              </div>
              <Link href="/admin" className="btn btn-ghost text-xl">Admin Panel</Link>
            </div>
            
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1">
                <li><Link href="/admin">Dashboard</Link></li>
                <li><Link href="/admin/create">Create Post</Link></li>
              </ul>
            </div>
            
            <div className="navbar-end gap-2">
              <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                  <div className="w-10 rounded-full bg-primary text-primary-content flex items-center justify-center">
                    <span className="font-bold">{user?.email?.charAt(0).toUpperCase()}</span>
                  </div>
                </div>
                <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                  <li><span className="text-sm">{user?.email}</span></li>
                  <li><button onClick={handleLogout}>Logout</button></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="stats shadow">
            <div className="stat">
              <div className="stat-title">Total Posts</div>
              <div className="stat-value text-primary">{posts.length}</div>
            </div>
          </div>
          
          <div className="stats shadow">
            <div className="stat">
              <div className="stat-title">Published</div>
              <div className="stat-value text-success">
                {posts.filter(p => p.status === 'published').length}
              </div>
            </div>
          </div>
          
          <div className="stats shadow">
            <div className="stat">
              <div className="stat-title">Drafts</div>
              <div className="stat-value text-warning">
                {posts.filter(p => p.status === 'draft').length}
              </div>
            </div>
          </div>
        </div>

        {/* Create Button */}
        <div className="mb-8">
          <Link href="/admin/create" className="btn btn-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
            Create New Post
          </Link>
        </div>

        {/* Posts Table */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Posts</h2>
            
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Views</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr key={post.id} className="hover">
                      <td>
                        <div className="flex items-center gap-3">
                          {post.featured_image && (
                            <div className="avatar">
                              <div className="mask mask-squircle w-12 h-12">
                                <img src={post.featured_image} alt={post.title} />
                              </div>
                            </div>
                          )}
                          <div>
                            <div className="font-bold">{post.title}</div>
                            <div className="text-sm opacity-50">/{post.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className={`badge ${post.status === 'published' ? 'badge-success' : 'badge-warning'}`}>
                          {post.status}
                        </div>
                      </td>
                      <td>
                        {new Date(post.created_at).toLocaleDateString()}
                      </td>
                      <td>{post.views || 0}</td>
                      <td>
                        <div className="flex gap-2">
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            className="btn btn-ghost btn-xs"
                          >
                            View
                          </Link>
                          <Link
                            href={`/admin/edit/${post.id}`}
                            className="btn btn-ghost btn-xs"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(post.id)}
                            className="btn btn-ghost btn-xs text-error"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}