'use client';

import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_KEY, SUPABASE_URL } from './env';

let client: SupabaseClient | null = null;

/** Browser Supabase client. The session lives in cookies so the server (proxy) can check it too. */
export function supabase(): SupabaseClient {
  client ??= createBrowserClient(SUPABASE_URL, SUPABASE_KEY);
  return client;
}

/**
 * True when this browser holds a session cookie (sb-<project>-auth-token, maybe
 * split into .0, .1 …). Only a quick "was someone signed in here?" check with no
 * network: whether the session is still valid is asked of the Auth server.
 */
export function hasSessionCookie(): boolean {
  if (typeof document === 'undefined') return false;
  return /(?:^|;\s*)sb-[^=;]+-auth-token(?:\.\d+)?=[^;]/.test(document.cookie);
}
