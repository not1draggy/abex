import type { Metadata } from 'next';
import { abex, fact, isConfirmed } from '@/content/abex';
import { Doplnit } from '@/components/Doplnit';
import { Zavolat } from '@/components/Zavolat';

export const metadata: Metadata = {
  title: 'O nás',
  description:
    'Ako pristupujeme k rodinám, ktoré práve niekoho stratili — pokojne, diskrétne a bez nátlaku.',
};

export default function Page() {
  const { identita, miesto } = abex;

  return (
    <>
      <section data-section="o-nas-uvod">
        <div className="container-page band-minor" data-anim="o-nas-uvod">
          <h1 className="type-h1">O nás</h1>
          <p className="type-lead mt-6">
            {fact(identita.obchodneMeno)} je pohrebná a súvisiaca služba
            {isConfirmed(miesto.spadovaOblast) ? (
              <> pôsobiaca v oblasti {miesto.spadovaOblast.value}.</>
            ) : (
              <>
                {' '}
                — <Doplnit co="spádová oblasť" />
              </>
            )}
          </p>
        </div>
      </section>

      <section data-section="pristup" className="pas-bone">
        <div className="container-page band" data-anim="pristup">
          <div className="rozdelenie">
            <div className="rozdelenie__uzke">
              <h2 className="type-h2">Ako pracujeme</h2>
            </div>
            <div className="rozdelenie__siroke proza">
              <p className="type-body">
                Pohreb sa vybavuje raz a nedá sa zopakovať. Preto k nemu pristupujeme
                pokojne a bez nátlaku. Nepredávame nič navyše a nikoho do ničoho
                netlačíme.
              </p>
              <p className="type-body">
                Povieme vám, čo treba vybaviť a v akom poradí, čo zabezpečíme my a čo
                musíte urobiť vy osobne. Ak niečo počká, povieme vám aj to.
              </p>
              <p className="type-body">
                Diskrétnosť považujeme za samozrejmosť. To, čo sa u vás doma deje, sa
                nikde ďalej nedostane.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section data-section="firma">
        <div className="container-page band" data-anim="firma">
          <div className="rozdelenie">
            <div className="rozdelenie__uzke">
              <h2 className="type-h2">Firma</h2>
            </div>
            <div className="rozdelenie__siroke">
              <dl className="udaje">
                <div className="udaj">
                  <dt className="type-small udaj__nazov">Obchodné meno</dt>
                  <dd className="type-body">{fact(identita.obchodneMeno)}</dd>
                </div>
                <div className="udaj">
                  <dt className="type-small udaj__nazov">Sídlo</dt>
                  <dd className="type-body">
                    {isConfirmed(miesto.sidlo) ? (
                      <>
                        {miesto.sidlo.value.ulica}, {miesto.sidlo.value.psc}{' '}
                        {miesto.sidlo.value.mesto}
                      </>
                    ) : (
                      <Doplnit co="sídlo podľa OR SR" />
                    )}
                  </dd>
                </div>
                <div className="udaj">
                  <dt className="type-small udaj__nazov">IČO</dt>
                  <dd className="type-body">
                    {isConfirmed(identita.ico) ? identita.ico.value : <Doplnit co="IČO" />}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section data-section="o-nas-vyzva" className="on-dark sekcia-stred">
        <div className="container-page band" data-anim="o-nas-vyzva">
          <h2 className="type-h2">Sme na telefóne</h2>
          <p className="type-lead sekcia-stred__lead">
            Zavolajte kedykoľvek. Aj vtedy, keď ešte neviete, na čo sa opýtať.
          </p>
          <div className="hero__akcie">
            <Zavolat source="o-nas" />
          </div>
        </div>
      </section>
    </>
  );
}
