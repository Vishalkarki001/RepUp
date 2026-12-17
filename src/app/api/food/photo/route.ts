import type { NextRequest } from 'next/server';
import { dayStartIso, userTz } from '@/lib/coach-server';
import { readFoodPhoto, photoAiReady } from '@/lib/food/photo-ai';
import { foodsForPhoto } from '@/lib/food/photo-server';
import { imageType, itemsFromAi, PHOTO_DAILY, PHOTO_DAILY_TOTAL, PHOTO_MAX_BYTES, type PhotoAnswer } from '@/lib/food/photo';
import { adminDb, signedInUser, withinLimit } from '@/lib/supabase/admin';

/** Reading a photo takes a few seconds (up to ~25 s when the AI is slow). */
export const maxDuration = 60;

const NO_STORE = { 'Cache-Control': 'private, no-store' };
const answer = (body: PhotoAnswer, status = 200) => Response.json(body, { status, headers: NO_STORE });

/**
 * POST /api/food/photo  (form data: photo = a JPG / PNG / WebP, at most 1.5 MB)
 * → the foods in the photo with an amount for each, ready to add, and how many
 *   photos are left today.
 *
 * The photo is read in memory, sent to the AI, and forgotten: it's never saved.
 * The daily limit (10 per person, per their own day) is kept in the database
 * by the server; nothing the app sends can change it. A photo the AI couldn't
 * answer (busy, down) doesn't count.
 */
export async function POST(request: NextRequest) {
  const user = await signedInUser();
  if (!user) return answer({ error: 'Sign in first.' }, 401);
  const db = adminDb();
  if (!db || !photoAiReady()) return answer({ error: 'Food photos aren’t switched on yet.' }, 503);

  // Too big: say so before reading it.
  if (Number(request.headers.get('content-length') ?? 0) > PHOTO_MAX_BYTES + 100_000) return answer({ error: 'That photo is too big. Please try another one.' }, 413);
  const form = await request.formData().catch(() => null);
  const file = form?.get('photo');
  if (!(file instanceof Blob)) return answer({ error: 'No photo was sent.' }, 400);
  if (file.size > PHOTO_MAX_BYTES) return answer({ error: 'That photo is too big. Please try another one.' }, 413);
  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = imageType(bytes);
  if (!type || bytes.length < 100) return answer({ error: 'Please send a photo (JPG, PNG or WebP).' }, 415);

  // Claim one of today's photos: counted and saved in one step, so a burst of requests can't pass the limit.
  const tz = await userTz(db, user);
  const { data: claim, error: claimError } = await db.rpc('food_photo_claim', { p_user: user, p_since: dayStartIso(tz), p_limit: PHOTO_DAILY });
  if (claimError) {
    console.error('food photo limit check failed:', claimError.message);
    return answer({ error: 'Couldn’t check the photo right now. Please try again.' }, 503);
  }
  const row = (claim as { scan_id: number; used: number }[] | null)?.[0];
  if (!row) return answer({ error: `You’ve used today’s ${PHOTO_DAILY} photos. Search or scan instead, and photos are back tomorrow.`, left: 0 }, 429);
  const left = Math.max(0, PHOTO_DAILY - row.used);
  // A photo doesn't count if no answer came.
  const giveBack = async () => {
    const { error } = await db.from('food_photo_scans').delete().eq('id', row.scan_id).eq('user_id', user);
    if (error) console.error('food photo give-back failed:', error.message);
  };

  // Everyone together: each photo costs money.
  if (!(await withinLimit('photo:all', PHOTO_DAILY_TOTAL, true))) {
    await giveBack();
    return answer({ error: 'Food photos are very busy today. Please search or scan instead.', left: left + 1 }, 429);
  }

  let result: Awaited<ReturnType<typeof readFoodPhoto>>;
  try {
    result = await readFoodPhoto(bytes, type);
  } catch (e) {
    console.error('food photo failed:', (e as Error).message);
    await giveBack();
    return answer({ error: 'Couldn’t check the photo right now. Please try again in a minute.', left: left + 1 }, 503);
  }
  if (result.refused) return answer({ error: 'Couldn’t read this photo. Please try another one.', left }, 422);

  const items = itemsFromAi(result.report);
  if (!items.length) return answer({ items: [], left });
  try {
    return answer({ items: await foodsForPhoto(items, db), left });
  } catch (e) {
    console.error('food photo matching failed:', (e as Error).message);
    await giveBack();
    return answer({ error: 'Couldn’t check the photo right now. Please try again.', left: left + 1 }, 503);
  }
}
