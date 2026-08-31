import Link from 'next/link';
import { abex, fact, isConfirmed } from '@/content/abex';
import { kroky } from '@/content/prvaPomoc';
import { postup } from '@/content/postup';
import { Zavolat } from '@/components/Zavolat';
import { Doplnit } from '@/components/Doplnit';

/**
 * §5 Poradie sekcií je zámerné. Kto práve niekoho stratil, nechce ako prvé
 * katalóg služieb — preto ide skrátená „prvá pomoc“ hneď za hlavičkou.
 */
export default function Home() {
  const { identita, miesto, kontakt, sluzby } = abex;
  const nonstopPrevoz =
    isConfirmed(kontakt.nonstopPrevozZosnulych) && kontakt.nonstopPrevozZosnulych.value;

  return (
    <>
      {/* 1 — hero ------------------------------------------------- */}
      <section data-section="hero" className="hero">
        <div className="container-page band" data-anim="hero">
          <h1 className="type-display hero__meno">{fact(identita.obchodneMeno)}</h1>
          <p className="type-lead hero__podnadpis">
            Pohrebná a súvisiaca služba
            {isConfirmed(miesto.spadovaOblast) ? <> — {miesto.spadovaOblast.value}</> : null}
          </p>
          {isConfirmed(miesto.spadovaOblast) ? null : (
            <p className="hero__doplnit">
              <Doplnit co="spádová oblasť" />
            </p>
          )}
          {nonstopPrevoz ? (
            <p className="type-body hero__dostupnost">
              Prevoz zosnulých zabezpečujeme non-stop.
            </p>
          ) : null}
          <div className="hero__akcie">
            <Zavolat source="hero" />
            <Link className="cta-write" href="/kontakt">
              Napísať nám
            </Link>
          </div>
        </div>
      </section>

      {/* 2 — prvá pomoc ------------------------------------------- */}
      <section data-section="prva-pomoc" className="on-dark">
        <div className="container-page band" data-anim="prva-pomoc">
          <h2 className="type-h2">Čo robiť po úmrtí</h2>
          <p className="type-lead mt-6">
            Prvé hodiny majú svoje poradie. Nemusíte ho poznať — stačí ísť krok za krokom.
          </p>
          <ol className="kroky mt-12">
            {kroky.map((k) => (
              <li key={k.cislo} className="krok">
                <span className="krok__cislo" aria-hidden="true">
                  {k.cislo}
                </span>
                <div className="krok__telo">
                  <h3 className="type-h3">{k.nadpis}</h3>
                  <p className="type-body mt-3">{k.zhrnutie}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-12">
            <Link className="cta-write" href="/co-robit-po-umrti">
              Podrobný postup
            </Link>
          </p>
        </div>
      </section>

      {/* 3 — služby ----------------------------------------------- */}
      <section data-section="sluzby">
        <div className="container-page band" data-anim="sluzby">
          <div className="rozdelenie">
            <div className="rozdelenie__uzke">
              <h2 className="type-h2">Služby</h2>
            </div>
            <div className="rozdelenie__siroke">
              {isConfirmed(sluzby) ? (
                <ul className="sluzby">
                  {sluzby.value.map((s) => (
                    <li key={s.slug} className="sluzba">
                      <h3 className="type-h3">{s.nazov}</h3>
                      <p className="type-body mt-3">{s.popis}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="type-body">
                  <Doplnit co="zoznam služieb, ktoré ABEX reálne poskytuje" />
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4 — postup ----------------------------------------------- */}
      <section data-section="postup" className="pas-bone">
        <div className="container-page band" data-anim="postup">
          <h2 className="type-h2">Ako to prebieha</h2>
          <ol className="postup mt-12">
            {postup.map((f) => (
              <li key={f.cislo} className="postup__faza">
                <span className="postup__cislo" aria-hidden="true">
                  {f.cislo}
                </span>
                <h3 className="type-h3 mt-4">{f.nadpis}</h3>
                <p className="type-body mt-3">{f.popis}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 — o nás ------------------------------------------------ */}
      <section data-section="o-nas">
        <div className="container-page band" data-anim="o-nas">
          <div className="rozdelenie">
            <div className="rozdelenie__uzke">
              <h2 className="type-h2">O nás</h2>
            </div>
            <div className="rozdelenie__siroke">
              <p className="type-lead">
                Pohreb sa vybavuje raz a nedá sa zopakovať. Preto k nemu pristupujeme
                pokojne, diskrétne a bez nátlaku.
              </p>
              <p className="type-body mt-6">
                Povieme vám, čo treba vybaviť a v akom poradí. Na nič sa neponáhľame
                a do ničoho vás nenútime.
              </p>
              <p className="mt-6">
                <Link className="cta-write" href="/o-nas">
                  Viac o nás
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6 — kontakt ---------------------------------------------- */}
      <section data-section="kontakt" className="pas-bone">
        <div className="container-page band sekcia-stred" data-anim="kontakt">
          <h2 className="type-h2">Kontakt</h2>
          <p className="type-lead sekcia-stred__lead">
            Ak neviete, čo máte robiť, zavolajte. Pomôžeme vám zorientovať sa.
          </p>
          <div className="hero__akcie">
            <Zavolat source="kontakt" />
            <Link className="cta-write" href="/kontakt">
              Napísať nám
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
