// Temporary simplified Supabase client for testing Creem payment
export async function createClient() {
  // Return a minimal client that won't cause cookie errors
  console.log('⚠️ Using simplified Supabase client for testing')
  return {
    auth: {
      getUser: () => ({ data: { user: null }, error: null })
    }
  }
}