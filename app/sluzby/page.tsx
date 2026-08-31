import type { Metadata } from 'next';
import { abex, isConfirmed } from '@/content/abex';
import { Doplnit } from '@/components/Doplnit';
import { Zavolat } from '@/components/Zavolat';

export const metadata: Metadata = {
  title: 'Služby',
  description:
    'Prehľad služieb, ktoré zabezpečujeme pri úmrtí blízkeho — od prevozu zosnulého po prípravu rozlúčky.',
};

export default function Page() {
  const { sluzby } = abex;

  return (
    <>
      <section data-section="sluzby-uvod">
        <div className="container-page band-minor" data-anim="sluzby-uvod">
          <h1 className="type-h1">Služby</h1>
          <p className="type-lead mt-6">
            Ak si nie ste istí, čo všetko treba zabezpečiť, zavolajte. Prejdeme to
            spolu podľa toho, čo je vo vašej situácii potrebné.
          </p>
        </div>
      </section>

      <section data-section="zoznam" className="pas-bone">
        <div className="container-page band" data-anim="zoznam">
          {isConfirmed(sluzby) ? (
            <ul className="sluzby">
              {sluzby.value.map((s) => (
                <li key={s.slug} className="sluzba">
                  <h2 className="type-h3">{s.nazov}</h2>
                  <p className="type-body mt-3">{s.popis}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="type-body">
              <Doplnit co="zoznam služieb potvrdený klientom" />
            </p>
          )}
        </div>
      </section>

      <section data-section="sluzby-vyzva" className="sekcia-stred">
        <div className="container-page band" data-anim="sluzby-vyzva">
          <h2 className="type-h2">Nie ste si istí, čo potrebujete?</h2>
          <p className="type-lead sekcia-stred__lead">
            Zavolajte a povieme vám, čo je vo vašom prípade potrebné vybaviť.
          </p>
          <div className="hero__akcie">
            <Zavolat source="sluzby" />
          </div>
        </div>
      </section>
    </>
  );
}
