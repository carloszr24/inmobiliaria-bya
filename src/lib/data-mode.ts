export function isSupabaseConfigured(): boolean {
  if (process.env.DATA_MODE === 'local') return false
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
}

export function isLocalMode(): boolean {
  return !isSupabaseConfigured()
}
