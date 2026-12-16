'use client';

import dynamic from 'next/dynamic';
import { Loader } from '@/components/Loader';

/**
 * The tracker keeps all data on the device (localStorage), so it renders on the
 * client only. This avoids hydration mismatches and keeps the app usable offline.
 *
 */
const App = dynamic(() => import('@/components/App').then((m) => m.App), {
  ssr: false,
  loading: () => <Loader />,
});

/**
 * Opened from the home-screen icon, the app starts from the saved copy (see
 * public/sw.js) while the newest version downloads behind it. If that copy is
 * from before a release and asks for a build file the server no longer has,
 * load the app fresh from the network once, instead of breaking.
 */
if (typeof window !== 'undefined') {
  const KEY = 'repup:stale-reload';
  const reloadFresh = () => {
    try {
      const last = Number(sessionStorage.getItem(KEY) || 0);
      if (Date.now() - last < 60_000) return; // once a minute at most: never a reload loop
      sessionStorage.setItem(KEY, String(Date.now()));
    } catch {
      return;
    }
    // Without ?source=pwa the service worker asks the network first.
    window.location.replace('/');
  };
  window.addEventListener(
    'error',
    (e) => {
      const el = e.target;
      const src = el instanceof HTMLScriptElement ? el.src : el instanceof HTMLLinkElement ? el.href : '';
      if (src.includes('/_next/static/')) reloadFresh();
    },
    true, // a script that fails to load doesn't bubble: catch it on the way down
  );
  window.addEventListener('unhandledrejection', (e) => {
    const r = e.reason as { name?: string; message?: string } | undefined;
    if (/ChunkLoadError|Loading chunk|dynamically imported module|Importing a module script failed/i.test(`${r?.name} ${r?.message}`)) reloadFresh();
  });
}

export function ClientApp() {
  return <App />;
}
