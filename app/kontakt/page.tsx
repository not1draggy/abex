import type { Metadata } from 'next';
import { abex, isConfirmed } from '@/content/abex';
import { Zavolat } from '@/components/Zavolat';
import { Doplnit } from '@/components/Doplnit';
import { KontaktnyFormular } from '@/components/KontaktnyFormular';

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Telefón, e-mail a otváracie hodiny. Ozvite sa nám kedykoľvek — poradíme vám, čo treba vybaviť ako prvé.',
};

export default function Page() {
  const { kontakt, miesto } = abex;

  return (
    <>
      <section data-section="kontakt-uvod" className="sekcia-stred">
        <div className="container-page band-minor" data-anim="kontakt-uvod">
          <h1 className="type-h1">Kontakt</h1>
          <p className="type-lead sekcia-stred__lead">
            Ak neviete, čo máte robiť, zavolajte. Pomôžeme vám zorientovať sa.
          </p>
          <div className="hero__akcie">
            <Zavolat source="kontakt-stranka" />
          </div>
        </div>
      </section>

      <section data-section="udaje" className="pas-bone">
        <div className="container-page band" data-anim="udaje">
          <dl className="udaje">
            <div className="udaj">
              <dt className="type-small udaj__nazov">Telefón</dt>
              <dd className="type-body">
                {isConfirmed(kontakt.telefonHlavny) ? (
                  <a href={`tel:${kontakt.telefonHlavny.value.replace(/\s/g, '')}`}>
                    {kontakt.telefonHlavny.value}
                  </a>
                ) : (
                  <Doplnit co="hlavný telefón" />
                )}
              </dd>
            </div>

            <div className="udaj">
              <dt className="type-small udaj__nazov">Non-stop linka</dt>
              <dd className="type-body">
                {isConfirmed(kontakt.nonstopLinka) && kontakt.nonstopLinka.value !== null ? (
                  <a href={`tel:${kontakt.nonstopLinka.value.replace(/\s/g, '')}`}>
                    {kontakt.nonstopLinka.value}
                  </a>
                ) : (
                  <Doplnit co="číslo non-stop linky" />
                )}
              </dd>
            </div>

            <div className="udaj">
              <dt className="type-small udaj__nazov">E-mail</dt>
              <dd className="type-body">
                {isConfirmed(kontakt.email) ? (
                  <a href={`mailto:${kontakt.email.value}`}>{kontakt.email.value}</a>
                ) : (
                  <Doplnit co="e-mail" />
                )}
              </dd>
            </div>

            <div className="udaj">
              <dt className="type-small udaj__nazov">Kancelária</dt>
              <dd className="type-body">
                {isConfirmed(miesto.prevadzka) && miesto.prevadzka.value !== null ? (
                  <>
                    {miesto.prevadzka.value.ulica}, {miesto.prevadzka.value.psc}{' '}
                    {miesto.prevadzka.value.mesto}
                  </>
                ) : isConfirmed(miesto.sidlo) ? (
                  <>
                    {miesto.sidlo.value.ulica}, {miesto.sidlo.value.psc}{' '}
                    {miesto.sidlo.value.mesto}
                  </>
                ) : (
                  <Doplnit co="adresa kancelárie" />
                )}
              </dd>
            </div>

            <div className="udaj">
              <dt className="type-small udaj__nazov">Otváracie hodiny</dt>
              <dd className="type-body">
                {isConfirmed(kontakt.otvaracieHodiny) ? (
                  <ul className="hodiny">
                    {kontakt.otvaracieHodiny.value.map((d) => (
                      <li key={d.den}>
                        <span>{d.den}</span>
                        <span>{d.hodiny ?? 'zatvorené'}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Doplnit co="otváracie hodiny po dňoch" />
                )}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section data-section="formular">
        <div className="container-page band" data-anim="formular">
          <div className="rozdelenie">
            <div className="rozdelenie__uzke">
              <h2 className="type-h2">Napíšte nám</h2>
              <p className="type-body mt-6">
                Ak je situácia naliehavá, zavolajte radšej telefonicky — na správy
                odpovedáme v pracovnom čase.
              </p>
            </div>
            <div className="rozdelenie__siroke">
              <KontaktnyFormular />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
