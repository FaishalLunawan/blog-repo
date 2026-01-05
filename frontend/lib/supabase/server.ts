// /lib/supabase/server.ts - NO AUTH VERSION
import { createClient } from '@supabase/supabase-js'

// Untuk blog tanpa authentication, cukup pakai createClient biasa
export const createSupabaseServerClient = () => {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!
  )
}