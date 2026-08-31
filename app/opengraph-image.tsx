import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { abex, fact } from '@/content/abex';

export const alt = 'ABEX s. r. o. — pohrebná a súvisiaca služba';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * §6 Jeden OG obrázok, čisto typografický, generovaný pri builde.
 * Rovnaký jazyk ako web: kameň, vlasová linka, centrovaná sadzba.
 */
export default async function Image() {
  const font = readFileSync(join(process.cwd(), 'fonts', 'SourceSerif4-OG.ttf'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#E6E3DC',
          color: '#191713',
          fontFamily: 'Source Serif 4',
        }}
      >
        <div style={{ fontSize: 96, letterSpacing: '-0.02em' }}>
          {fact(abex.identita.obchodneMeno)}
        </div>
        <div style={{ width: 220, height: 1, backgroundColor: '#666158', margin: '40px 0' }} />
        <div style={{ fontSize: 34, color: '#3A362F' }}>Pohrebná a súvisiaca služba</div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Source Serif 4', data: font, style: 'normal', weight: 400 }],
    },
  );
}
