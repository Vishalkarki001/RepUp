import { createHash } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { adminDb } from '@/lib/supabase/admin';
import { cleanPath, deviceOf, indiaDay, isBot, sourceOf } from '@/lib/visits';

/**
 * POST /api/v { p: path, r: referrer, f: ?from= tag }: count one view of a
 * public page, for the admin "Visitors" section. Sent by the page itself
 * (src/components/site/VisitBeacon.tsx). Nothing is stored that could name a
 * person: no cookie, no IP address, and the visitor code changes every day.
 * Always answers 204, whatever happened.
 */
const done = () => new Response(null, { status: 204 });

export async function POST(request: NextRequest) {
  try {
    const ua = request.headers.get('user-agent') ?? '';
    if (isBot(ua)) return done();
    // Only our own pages count (a page elsewhere can't post views for us).
    const origin = request.headers.get('origin');
    if (origin && new URL(origin).host !== (request.headers.get('host') ?? request.nextUrl.host)) return done();

    const raw = await request.text();
    if (raw.length > 2000) return done();
    const body = JSON.parse(raw) as { p?: unknown; r?: unknown; f?: unknown };
    const path = cleanPath(body.p);
    if (!path) return done();

    const db = adminDb();
    if (!db) return done();
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || '';
    const salt = process.env.VISITS_SALT || process.env.SUPABASE_SECRET_KEY || 'repup';
    const visitor = createHash('sha256').update(`${salt}|${indiaDay()}|${ip}|${ua}`).digest('hex').slice(0, 32);
    const country = (request.headers.get('x-vercel-ip-country') ?? '').toUpperCase();

    const { error } = await db.rpc('log_visit', {
      p_visitor: visitor,
      p_path: path,
      p_source: sourceOf(typeof body.r === 'string' ? body.r.slice(0, 500) : '', typeof body.f === 'string' ? body.f : '', request.nextUrl.hostname),
      p_country: /^[A-Z]{2}$/.test(country) && country !== 'XX' ? country : null,
      p_device: deviceOf(ua),
    });
    if (error) console.error('visit not saved:', error.message);
  } catch {
    /* a bad request: ignore it */
  }
  return done();
}
