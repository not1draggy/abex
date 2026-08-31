import type { Metadata } from 'next';
import { abex, fact, isConfirmed } from '@/content/abex';
import { Doplnit } from '@/components/Doplnit';

export const metadata: Metadata = {
  title: 'Ochrana osobných údajov',
  description:
    'Aké osobné údaje spracúvame, na aký účel, ako dlho ich uchovávame a aké máte práva.',
  robots: { index: false, follow: true },
};

export default function Page() {
  const { identita, miesto, kontakt } = abex;

  return (
    <section data-section="gdpr">
      <div className="container-page band-minor" data-anim="gdpr">
        <h1 className="type-h1">Ochrana osobných údajov</h1>
        <div className="column-text proza mt-12">
          <p className="type-lead">
            Cez kontaktný formulár nám zverujete údaje v situácii, ktorá je pre vás
            ťažká. Nižšie je jasne napísané, čo s nimi robíme.
          </p>

          <h2 className="type-h2">Prevádzkovateľ</h2>
          <p className="type-body">
            {fact(identita.obchodneMeno)}
            {isConfirmed(miesto.sidlo) ? (
              <>
                , so sídlom {miesto.sidlo.value.ulica}, {miesto.sidlo.value.psc}{' '}
                {miesto.sidlo.value.mesto}
              </>
            ) : (
              <>
                , <Doplnit co="sídlo prevádzkovateľa" />
              </>
            )}
            {isConfirmed(identita.ico) ? <>, IČO {identita.ico.value}</> : null}.
          </p>
          <p className="type-body">
            Kontakt vo veciach ochrany údajov:{' '}
            {isConfirmed(kontakt.email) ? (
              <a href={`mailto:${kontakt.email.value}`}>{kontakt.email.value}</a>
            ) : (
              <Doplnit co="e-mail pre otázky k ochrane údajov" />
            )}
          </p>

          <h2 className="type-h2">Aké údaje spracúvame</h2>
          <p className="type-body">
            Len tie, ktoré nám sami napíšete do formulára: meno, telefón alebo
            e-mail a text správy. Nič ďalšie od vás nezisťujeme.
          </p>

          <h2 className="type-h2">Na aký účel</h2>
          <p className="type-body">
            Výhradne na to, aby sme vám mohli odpovedať a dohodnúť ďalší postup.
            Na marketing ich nepoužívame a nikomu ich nepredávame.
          </p>

          <h2 className="type-h2">Právny základ</h2>
          <p className="type-body">
            Váš súhlas podľa článku 6 ods. 1 písm. a) nariadenia GDPR. Súhlas
            udeľujete zaškrtnutím políčka vo formulári — bez neho správu neodošlete
            a my ju nespracujeme. Súhlas môžete kedykoľvek odvolať.
          </p>

          <h2 className="type-h2">Ako dlho údaje uchovávame</h2>
          <p className="type-body">
            Správu a kontaktné údaje uchovávame najviac jeden rok od poslednej
            komunikácie, alebo do odvolania súhlasu — podľa toho, čo nastane skôr.
            Potom ich vymažeme.
          </p>

          <h2 className="type-h2">Komu údaje sprístupňujeme</h2>
          <p className="type-body">
            Nikomu okrem poskytovateľa hostingu, ktorý zabezpečuje prevádzku tejto
            stránky. Údaje neposielame mimo Európsku úniu.
          </p>

          <h2 className="type-h2">Vaše práva</h2>
          <p className="type-body">
            Máte právo na prístup k svojim údajom, na ich opravu alebo vymazanie, na
            obmedzenie spracúvania, na prenosnosť údajov, právo namietať a právo
            kedykoľvek odvolať súhlas. Odvolanie súhlasu nemá vplyv na zákonnosť
            spracúvania pred jeho odvolaním.
          </p>
          <p className="type-body">
            Ak máte pocit, že s vašimi údajmi nezaobchádzame správne, môžete podať
            sťažnosť Úradu na ochranu osobných údajov Slovenskej republiky.
          </p>

          <h2 className="type-h2">Cookies a meranie návštevnosti</h2>
          <p className="type-body">
            Táto stránka nepoužíva cookies na sledovanie. Návštevnosť meriame
            anonymne, bez cookies a bez profilovania návštevníkov — preto tu
            nenájdete lištu so súhlasom s cookies.
          </p>
        </div>
      </div>
    </section>
  );
}
