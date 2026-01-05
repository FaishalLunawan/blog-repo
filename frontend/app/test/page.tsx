// app/test/page.tsx - SIMPLIFIED VERSION
import { createSupabaseServerClient } from '@/lib/supabase/server'

export default async function TestPage() {
  const supabase = createSupabaseServerClient()
  
  // Test 1: Count posts
  const { count, error: countError } = await supabase
    .from('posts')
    .select('*', { count: 'exact', head: true })

  // Test 2: Get sample posts
  const { data: posts, error: postsError } = await supabase
    .from('posts')
    .select('id, title, status')
    .limit(3)

  const hasError = countError || postsError
  const errorMessage = countError?.message || postsError?.message

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Supabase Connection Test</h1>
      
      {hasError ? (
        <div className="space-y-6">
          {/* Error Section */}
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <h2 className="text-xl font-bold text-red-700 mb-2">❌ Connection Failed</h2>
            <p className="text-red-600">{errorMessage}</p>
          </div>

          {/* Debug Info */}
          <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <h3 className="font-bold mb-2">Debug Information:</h3>
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium">Supabase URL:</span>{' '}
                <code className="bg-gray-100 px-1 rounded">
                  {process.env.NEXT_PUBLIC_SUPABASE_URL ? '✓ Set' : '✗ Missing'}
                </code>
              </p>
              <p>
                <span className="font-medium">Anon Key:</span>{' '}
                <code className="bg-gray-100 px-1 rounded">
                  {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✓ Set' : '✗ Missing'}
                </code>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Success Section */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h2 className="text-xl font-bold text-green-700 mb-2">✅ Connection Successful!</h2>
            <p>Database is properly connected.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-bold text-blue-700">Total Posts</h3>
              <p className="text-3xl font-bold">{count || 0}</p>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <h3 className="font-bold text-purple-700">Sample Posts</h3>
              <p className="text-3xl font-bold">{posts?.length || 0}</p>
            </div>
          </div>

          {/* Posts List */}
          {posts && posts.length > 0 && (
            <div className="p-4 border rounded-lg">
              <h3 className="font-bold mb-3">Recent Posts:</h3>
              <div className="space-y-2">
                {posts.map((post) => (
                  <div key={post.id} className="flex items-center justify-between p-2 border-b last:border-b-0">
                    <span className="truncate">{post.title}</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      post.status === 'published' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {post.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-8 flex gap-4">
        <a 
          href="/" 
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
        >
          Go to Home
        </a>
        <a 
          href="/api/test" 
          className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
          target="_blank"
        >
          Test API Route
        </a>
      </div>
    </div>
  )
}