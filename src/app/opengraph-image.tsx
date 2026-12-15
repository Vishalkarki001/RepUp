import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'RepUp: free gym workout tracker. Log sets, reps and kg, then beat last time.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The picture shown when a RepUp link is shared on WhatsApp, X, LinkedIn… */
export default async function Image() {
  const icon = await readFile(join(process.cwd(), 'public/icon-512.png'));
  const src = `data:image/png;base64,${icon.toString('base64')}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 64,
          padding: '0 96px',
          background: 'radial-gradient(70% 90% at 85% 15%, rgba(31,242,122,0.28), transparent 70%), linear-gradient(135deg, #030a06 0%, #07150d 55%, #0a2a18 100%)',
          color: 'white',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={300} height={300} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', fontSize: 104, fontWeight: 800, fontStyle: 'italic', letterSpacing: -4 }}>
            Rep<span style={{ color: '#1ff27a' }}>Up</span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 600, lineHeight: 1.2, maxWidth: 640 }}>Log sets, reps & kg. See last time. Beat it.</div>
          <div style={{ fontSize: 30, color: '#8dffb8' }}>Free gym workout tracker · works offline</div>
        </div>
      </div>
    ),
    size,
  );
}
