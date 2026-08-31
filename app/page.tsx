import Link from 'next/link';
import { abex, fact, pendingFields } from '@/content/abex';

/**
 * Dočasná stránka fázy 0. Skutočná domovská stránka vzniká vo fáze 2,
 * až keď budú v §1 doplnené fakty.
 */
export default function Home() {
  const missing = pendingFields();

  return (
    <main className="container-page band">
      <h1 className="type-h1">{fact(abex.identita.obchodneMeno)}</h1>
      <p className="type-lead mt-6">
        Základ projektu (fáza 0). Obsah stránky sa stavia až po doplnení faktov
        v <code>content/abex.ts</code>.
      </p>
      <hr className="rule my-12" />
      <p className="type-body">
        Nepotvrdených údajov: <strong>{missing.length}</strong>.{' '}
        <Link className="cta-write" href="/styleguide">
          Dizajnový systém
        </Link>
      </p>
    </main>
  );
}
