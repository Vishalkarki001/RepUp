/** Page accent colours for the website (no React here: also used by the share images). */

/**
 * Page accent: the colour of a page's highlights (hero glow and dark bands, H1 highlight,
 * kickers, step numbers, tags, tips). Buttons and the logo always stay Electric Green.
 * Green (the default) sets nothing, so pages without an accent look exactly as before.
 * Every `ink` is at least 4.5:1 on white and on its `tint`.
 */
export type Accent = 'green' | 'orange' | 'blue' | 'violet' | 'rose' | 'teal';

const glow = (rgb: string, rgb2: string) =>
  `radial-gradient(60% 60% at 75% 30%, rgba(${rgb},0.30), transparent 70%), radial-gradient(40% 50% at 10% 90%, rgba(${rgb2},0.14), transparent 70%)`;
const lightGlow = (rgb: string) => `radial-gradient(55% 60% at 80% 20%, rgba(${rgb},0.26), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(${rgb},0.10), transparent 70%)`;
const ctaGlow = (rgb: string) => `radial-gradient(50% 80% at 50% 0%, rgba(${rgb},0.3), transparent 70%)`;

export const ACCENTS: Record<Exclude<Accent, 'green'>, Record<string, string>> = {
  orange: { ink: '#c2410c', bright: '#fb923c', soft: 'rgba(249,115,22,0.12)', line: 'rgba(234,88,12,0.3)', tint: '#fff7ed', deep: '#431407', hero: '#140b05', glow: glow('251,146,60', '253,186,116'), cta: ctaGlow('251,146,60'), lglow: lightGlow('251,146,60') },
  blue: { ink: '#1d4ed8', bright: '#60a5fa', soft: 'rgba(59,130,246,0.12)', line: 'rgba(37,99,235,0.3)', tint: '#eff6ff', deep: '#172554', hero: '#050b1a', glow: glow('96,165,250', '147,197,253'), cta: ctaGlow('96,165,250'), lglow: lightGlow('96,165,250') },
  violet: { ink: '#6d28d9', bright: '#a78bfa', soft: 'rgba(139,92,246,0.12)', line: 'rgba(124,58,237,0.3)', tint: '#f5f3ff', deep: '#2e1065', hero: '#0c0718', glow: glow('167,139,250', '196,181,253'), cta: ctaGlow('167,139,250'), lglow: lightGlow('167,139,250') },
  rose: { ink: '#be123c', bright: '#fb7185', soft: 'rgba(244,63,94,0.12)', line: 'rgba(225,29,72,0.3)', tint: '#fff1f2', deep: '#4c0519', hero: '#15060a', glow: glow('251,113,133', '253,164,175'), cta: ctaGlow('251,113,133'), lglow: lightGlow('251,113,133') },
  teal: { ink: '#0f766e', bright: '#2dd4bf', soft: 'rgba(20,184,166,0.12)', line: 'rgba(13,148,136,0.3)', tint: '#f0fdfa', deep: '#042f2e', hero: '#031312', glow: glow('45,212,191', '94,234,212'), cta: ctaGlow('45,212,191'), lglow: lightGlow('45,212,191') },
};
