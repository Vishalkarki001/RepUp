import type { NextRequest } from 'next/server';
import { aiFoodSearch, aiSearchReady } from '@/lib/food/ai-search-server';
import { signedInUser } from '@/lib/supabase/admin';

export const maxDuration = 45;

const NO_STORE = { 'Cache-Control': 'private, no-store' };

/** GET /api/food/ai?q=… → foods from the AI for a search no list had; { pending } = ask again shortly. */
export async function GET(request: NextRequest) {
  const user = await signedInUser();
  if (!user) return Response.json({ error: 'sign in' }, { status: 401, headers: NO_STORE });
  const q = (request.nextUrl.searchParams.get('q') ?? '').trim();
  if (q.length < 3 || q.length > 80 || !aiSearchReady()) return Response.json({ foods: [] }, { headers: NO_STORE });
  try {
    const result = await aiFoodSearch()(q, user);
    const cache = result.foods.length ? { 'Cache-Control': 'private, max-age=600' } : NO_STORE;
    return Response.json(result, { headers: cache });
  } catch (e) {
    console.error('food ai search failed:', (e as Error).message);
    return Response.json({ foods: [] }, { status: 503, headers: NO_STORE });
  }
}
