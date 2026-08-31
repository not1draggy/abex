import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { sourceSerif } from './fonts';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { StickyCallBar, maCallBar } from '@/components/StickyCallBar';
import { abex, fact, isConfirmed } from '@/content/abex';
import { pripravenyNaSpustenie, zakladnaUrl } from '@/lib/pripravenost';
import './globals.css';

const meno = fact(abex.identita.obchodneMeno);

export const metadata: Metadata = {
  metadataBase: new URL(zakladnaUrl()),
  title: {
    default: `${meno} — pohrebná služba`,
    template: `%s — ${meno}`,
  },
  description:
    'Pohrebná a súvisiaca služba. Prevoz zosnulých zabezpečujeme non-stop. Poradíme vám, čo treba vybaviť ako prvé.',
  openGraph: {
    type: 'website',
    locale: 'sk_SK',
    siteName: meno,
  },
  twitter: { card: 'summary_large_image' },
  // Kým chýbajú kritické údaje z §1, web sa nesmie indexovať.
  robots: pripravenyNaSpustenie() ? { index: true, follow: true } : { index: false, follow: false },
};

/** §6 FuneralHome (LocalBusiness). Vykreslí sa až s overenými NAP údajmi. */
function schemaFirmy() {
  const { identita, miesto, kontakt, online } = abex;
  if (!isConfirmed(miesto.sidlo) || !isConfirmed(kontakt.telefonHlavny)) return null;

  const adresa = miesto.sidlo.value;
  return {
    '@context': 'https://schema.org',
    '@type': 'FuneralHome',
    name: fact(identita.obchodneMeno),
    telephone: kontakt.telefonHlavny.value,
    ...(isConfirmed(kontakt.email) ? { email: kontakt.email.value } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: adresa.ulica,
      postalCode: adresa.psc,
      addressLocality: adresa.mesto,
      addressCountry: 'SK',
    },
    ...(isConfirmed(online.googleBusinessProfile) && online.googleBusinessProfile.value
      ? { sameAs: [online.googleBusinessProfile.value] }
      : {}),
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const schema = schemaFirmy();

  return (
    <html lang="sk" className={sourceSerif.variable}>
      <body className={maCallBar() ? 'ma-call-bar' : undefined}>
        {schema ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ) : null}
        <a className="skip-link" href="#obsah">
          Preskočiť na obsah
        </a>
        <Header />
        <main id="obsah">{children}</main>
        <Footer />
        <StickyCallBar />
        {/* Skript beží len na Vercele; inde by 404-koval do konzoly. */}
        {process.env['VERCEL'] ? <Analytics /> : null}
      </body>
    </html>
  );
}
