import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { ACCENTS, type Accent } from './accents';

/**
 * The 1200×630 picture shown when a product page or blog post is shared
 * (WhatsApp, X, LinkedIn, Google Discover), in the page's own accent colour.
 * Used by the opengraph-image.tsx files next to those pages.
 */

export const SHARE_SIZE = { width: 1200, height: 630 };

export async function shareImage({ kicker, title, accent = 'green' }: { kicker: string; title: string; accent?: Accent }) {
  const icon = await readFile(join(process.cwd(), 'public/icon-192.png'));
  const src = `data:image/png;base64,${icon.toString('base64')}`;
  const a = accent === 'green' ? { bright: '#1ff27a', hero: '#06120b' } : { bright: ACCENTS[accent].bright ?? '#1ff27a', hero: ACCENTS[accent].hero ?? '#06120b' };
  const glowRgb = hexToRgb(a.bright);
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: `radial-gradient(70% 90% at 90% 10%, rgba(${glowRgb},0.32), transparent 70%), ${a.hero}`,
          color: 'white',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={64} height={64} alt="" />
          <div style={{ display: 'flex', fontSize: 44, fontWeight: 800, fontStyle: 'italic', letterSpacing: -1 }}>
            Rep<span style={{ color: '#1ff27a' }}>Up</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 600, color: a.bright }}>{kicker}</div>
          <div style={{ display: 'flex', fontSize: title.length > 70 ? 54 : 64, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 1000 }}>
            {title}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: 'rgba(255,255,255,0.65)' }}>Free · no ads · Indian food · getrepup.vercel.app</div>
      </div>
    ),
    SHARE_SIZE,
  );
}

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}
