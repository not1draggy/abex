import { abex, isConfirmed } from '@/content/abex';

/**
 * §3.5 Primárna akcia. Vždy skutočný <a href="tel:">, nikdy tlačidlo,
 * ktoré otvára okno. Číslo je vypísané ako text — musí sa dať prečítať
 * nahlas niekomu inému.
 *
 * Bez potvrdeného čísla sa vykreslí tvar tlačidla s viditeľnou značkou
 * namiesto čísla: klient vidí návrh tak, ako bude vyzerať, a zároveň
 * presne to, čo ešte chýba. Odkaz to nie je — nikam by neviedol.
 *
 * `source` označuje sekciu; vo fáze 4 z neho bude udalosť `call_click`.
 */
export function Zavolat({ source }: { source: string }) {
  const telefon = abex.kontakt.telefonHlavny;

  if (!isConfirmed(telefon)) {
    return (
      <span className="cta-call cta-call--caka">
        <span>Zavolať</span>
        <span className="cta-call__caka">doplní klient: telefónne číslo</span>
      </span>
    );
  }

  return (
    <a
      className="cta-call"
      href={`tel:${telefon.value.replace(/\s/g, '')}`}
      data-call-source={source}
    >
      <span>Zavolať</span>
      <span className="cta-call__cislo">{telefon.value}</span>
    </a>
  );
}
