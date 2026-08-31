import localFont from 'next/font/local';

/**
 * §2 Písmo self-hostované cez next/font/local. Žiadne Google Fonts CDN.
 *
 * Source Serif 4, variabilné, osi `wght` (400–600) a `opsz` (8–60).
 * Podmnožina latin + latin-ext, aby sedeli ľ ť ď ĺ ŕ ô ä. Jeden súbor, ~93 kB.
 * Postup generovania: scripts/subset-font.py
 */
export const sourceSerif = localFont({
  src: [
    {
      path: '../fonts/SourceSerif4-Variable-subset.woff2',
      weight: '400 600',
      style: 'normal',
    },
  ],
  variable: '--font-source-serif',
  display: 'swap',
  preload: true,
  fallback: ['Iowan Old Style', 'Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
});
