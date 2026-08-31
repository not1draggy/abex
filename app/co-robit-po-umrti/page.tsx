import type { Metadata } from 'next';
import Link from 'next/link';
import { kroky, caste } from '@/content/prvaPomoc';
import { Zavolat } from '@/components/Zavolat';

export const metadata: Metadata = {
  title: 'Čo robiť po úmrtí — postup krok za krokom',
  description:
    'Koho volať ako prvého, aké doklady sú potrebné a v akom poradí sa vybavuje pohreb. Pokojný prehľad prvých hodín a dní po úmrtí blízkeho.',
};

/** §6 HowTo + FAQPage. Bez tvrdení o ABEXe — len všeobecný postup. */
function schema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HowTo',
        name: 'Čo robiť po úmrtí blízkeho',
        description:
          'Postup pri úmrtí na Slovensku: obhliadka lekárom, prevoz zosnulého, potrebné doklady, dohodnutie pohrebu a vybavenie úmrtného listu.',
        step: kroky.map((k) => ({
          '@type': 'HowToStep',
          position: k.cislo,
          name: k.nadpis,
          text: k.detail.join(' '),
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: caste.map((o) => ({
          '@type': 'Question',
          name: o.otazka,
          acceptedAnswer: { '@type': 'Answer', text: o.odpoved },
        })),
      },
    ],
  };
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema()) }}
      />

      <section data-section="uvod">
        <div className="container-page band-minor" data-anim="uvod">
          <h1 className="type-h1">Čo robiť po úmrtí</h1>
          <p className="type-lead mt-6">
            Prvé hodiny majú svoje poradie. Nemusíte ho poznať a nemusíte ho zvládnuť
            sami — nižšie je celý postup, krok za krokom.
          </p>
        </div>
      </section>

      <section data-section="kroky" className="pas-bone">
        <div className="container-page band" data-anim="kroky">
          <ol className="kroky">
            {kroky.map((k) => (
              <li key={k.cislo} className="krok krok--siroky">
                <span className="krok__cislo" aria-hidden="true">
                  {k.cislo}
                </span>
                <div className="krok__telo">
                  <h2 className="type-h3">{k.nadpis}</h2>
                  {k.detail.map((odsek) => (
                    <p key={odsek.slice(0, 24)} className="type-body mt-4">
                      {odsek}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-section="pomoc" className="on-dark">
        <div className="container-page band" data-anim="pomoc">
          <h2 className="type-h2">Ak neviete, čo ďalej</h2>
          <p className="type-lead mt-6">
            Zavolajte. Nemusíte mať pripravené otázky ani rozhodnutia — povieme vám,
            čo treba urobiť teraz a čo pokojne počká.
          </p>
          <div className="hero__akcie">
            <Zavolat source="co-robit-po-umrti" />
            <Link className="cta-write" href="/kontakt">
              Napísať nám
            </Link>
          </div>
        </div>
      </section>

      <section data-section="caste-otazky">
        <div className="container-page band" data-anim="caste-otazky">
          <div className="rozdelenie">
            <div className="rozdelenie__uzke">
              <h2 className="type-h2">Časté otázky</h2>
            </div>
            <div className="rozdelenie__siroke">
              <dl className="otazky">
                {caste.map((o) => (
                  <div key={o.otazka} className="otazka">
                    <dt className="type-h3">{o.otazka}</dt>
                    <dd className="type-body mt-3">{o.odpoved}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
