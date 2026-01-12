// app/admin/create/page.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function CreatePostPage() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [featuredImage, setFeaturedImage] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [status, setStatus] = useState<'draft' | 'published'>('draft')
  const [loading, setLoading] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploadingImage(true)
      
      // Validasi file
      if (!file.type.startsWith('image/')) {
        alert('Silakan upload file gambar')
        return
      }

      // Generate unique filename
      const fileExt = file.name.split('.').pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
      const filePath = `posts/${fileName}`

      // Upload ke Supabase Storage
      const { data, error } = await supabase.storage
        .from('blog-images')
        .upload(filePath, file)

      if (error) throw error

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('blog-images')
        .getPublicUrl(filePath)

      setFeaturedImage(publicUrl)
      
    } catch (error) {
      console.error('Upload error:', error)
      alert('Gagal upload gambar')
    } finally {
      setUploadingImage(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/login')
        return
      }

      // Generate slug dari title
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

      // Insert post ke database
      const { error } = await supabase.from('posts').insert([{
        title,
        slug,
        excerpt,
        content,
        featured_image: featuredImage,
        tags,
        author_id: user.id,
        author_name: 'Anda',
        status,
        published_at: status === 'published' ? new Date().toISOString() : null
      }])

      if (error) throw error

      alert('Post berhasil dibuat!')
      router.push('/admin')
      router.refresh()

    } catch (error) {
      console.error('Error creating post:', error)
      alert('Gagal membuat post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-base-100">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-base-100 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="navbar">
            <div className="navbar-start">
              <div className="breadcrumbs text-sm">
                <ul>
                  <li><Link href="/admin" className="text-primary">Dashboard</Link></li> 
                  <li><span className="text-base-content/60">Buat Post Baru</span></li>
                </ul>
              </div>
            </div>
            
            <div className="navbar-center">
              <h1 className="text-xl font-bold">Buat Post Baru</h1>
            </div>
            
            <div className="navbar-end">
              <Link href="/admin" className="btn btn-ghost">
                ← Kembali
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Judul *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  placeholder="Judul postingan..."
                />
              </div>

              {/* Excerpt */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Ringkasan (Excerpt)</span>
                  <span className="label-text-alt">Maksimal 160 karakter</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full"
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Deskripsi singkat tentang postingan ini..."
                  maxLength={160}
                  rows={3}
                />
                <div className="label">
                  <span className="label-text-alt">{excerpt.length}/160 karakter</span>
                </div>
              </div>

              {/* Featured Image */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Gambar Utama</span>
                </label>
                
                <div className="space-y-4">
                  {featuredImage && (
                    <div className="relative rounded-box overflow-hidden border">
                      <div className="relative h-64">
                        <img
                          src={featuredImage}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setFeaturedImage('')}
                          className="absolute top-2 right-2 btn btn-circle btn-sm btn-error"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <div className="border-2 border-dashed border-base-300 rounded-box p-8 text-center">
                    <input
                      type="file"
                      id="image-upload"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <label
                      htmlFor="image-upload"
                      className="cursor-pointer inline-flex flex-col items-center"
                    >
                      {uploadingImage ? (
                        <>
                          <span className="loading loading-spinner loading-lg text-primary mb-2"></span>
                          <span className="text-base-content">Mengupload...</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-12 h-12 text-base-content/40 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-base-content font-medium">Klik untuk upload gambar</span>
                          <span className="text-base-content/60 text-sm">PNG, JPG, WEBP maksimal 5MB</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Konten *</span>
                </label>
                <textarea
                  className="textarea textarea-bordered w-full min-h-[300px] font-mono"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  placeholder="Tulis konten di sini... (Markdown didukung)"
                  rows={15}
                />
                <div className="label">
                  <span className="label-text-alt">Tips: Gunakan Markdown untuk formatting</span>
                </div>
              </div>

              {/* Tags */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Tags (pisahkan dengan koma)</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="teknologi, webdev, nextjs"
                  onChange={(e) => setTags(e.target.value.split(',').map(t => t.trim()).filter(t => t))}
                />
                <div className="label">
                  <span className="label-text-alt">Contoh: teknologi, tutorial, blog</span>
                </div>
              </div>

              {/* Status */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Status</span>
                </label>
                <div className="flex gap-4">
                  <label className="cursor-pointer label">
                    <input
                      type="radio"
                      name="status"
                      className="radio radio-primary"
                      value="draft"
                      checked={status === 'draft'}
                      onChange={() => setStatus('draft')}
                    />
                    <span className="label-text ml-2">Draft</span>
                  </label>
                  
                  <label className="cursor-pointer label">
                    <input
                      type="radio"
                      name="status"
                      className="radio radio-primary"
                      value="published"
                      checked={status === 'published'}
                      onChange={() => setStatus('published')}
                    />
                    <span className="label-text ml-2">Published</span>
                  </label>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4 pt-6">
                <div className="flex-1"></div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => router.back()}
                    className="btn btn-outline"
                  >
                    Batal
                  </button>
                  
                  {status === 'draft' ? (
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-primary"
                    >
                      {loading ? (
                        <>
                          <span className="loading loading-spinner loading-sm"></span>
                          Menyimpan...
                        </>
                      ) : 'Simpan sebagai Draft'}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn btn-success"
                    >
                      {loading ? (
                        <>
                          <span className="loading loading-spinner loading-sm"></span>
                          Mempublikasikan...
                        </>
                      ) : 'Publikasikan Sekarang'}
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
        
        {/* Markdown Help */}
        <div className="mt-8 card bg-base-200">
          <div className="card-body">
            <h3 className="card-title">📝 Panduan Markdown</h3>
            <div className="overflow-x-auto">
              <table className="table table-sm">
                <thead>
                  <tr>
                    <th>Markdown</th>
                    <th>Hasil</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-mono"># Judul</td>
                    <td><h1 className="text-xl font-bold">Judul</h1></td>
                  </tr>
                  <tr>
                    <td className="font-mono">## Sub Judul</td>
                    <td><h2 className="text-lg font-bold">Sub Judul</h2></td>
                  </tr>
                  <tr>
                    <td className="font-mono">**teks tebal**</td>
                    <td><strong>teks tebal</strong></td>
                  </tr>
                  <tr>
                    <td className="font-mono">*teks miring*</td>
                    <td><em>teks miring</em></td>
                  </tr>
                  <tr>
                    <td className="font-mono">[link](https://...)</td>
                    <td><a href="#" className="link">link</a></td>
                  </tr>
                  <tr>
                    <td className="font-mono">- item list</td>
                    <td>• item list</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}