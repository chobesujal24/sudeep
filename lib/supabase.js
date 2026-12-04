import { createClient } from '@supabase/supabase-js'

const configuredUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';

/*
 * Demo/preview support: when NEXT_PUBLIC_SUPABASE_URL is the sentinel
 * "__ORIGIN__" (used only for sandbox previews without real credentials),
 * the client talks to its own origin and the server talks to
 * DEMO_SERVER_ORIGIN; next.config.js rewrites /rest/v1/* to the local mock.
 * Real deployments set a normal https:// URL and are unaffected.
 */
function resolveSupabaseUrl() {
  if (configuredUrl !== '__ORIGIN__') return configuredUrl;
  if (typeof window !== 'undefined') return window.location.origin;
  return process.env.DEMO_SERVER_ORIGIN || 'http://localhost:3100';
}

// Create a single supabase client for interacting with your database
export const supabase = createClient(resolveSupabaseUrl(), supabaseAnonKey)
