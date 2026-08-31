import { abex, isConfirmed } from '@/content/abex';

/**
 * §3.5 Pevná lišta v spodnej časti obrazovky, na každej ceste, od prvého
 * vykreslenia. Obsahuje samotné číslo ako čitateľný text — človek v tejto
 * situácii ho musí vedieť niekomu nadiktovať, nielen naň klepnúť.
 *
 * Bez potvrdeného čísla sa nevykreslí nič. Číslo sa nevymýšľa.
 */
export function StickyCallBar() {
  const telefon = abex.kontakt.telefonHlavny;
  if (!isConfirmed(telefon)) return null;

  return (
    <div className="call-bar" data-anim="call-bar">
      <a
        className="call-bar__link"
        href={`tel:${telefon.value.replace(/\s/g, '')}`}
        data-call-source="sticky-bar"
      >
        <span className="call-bar__slovo">Zavolať</span>
        <span className="call-bar__cislo">{telefon.value}</span>
      </a>
    </div>
  );
}

/** Je lišta vykreslená? Layout podľa toho pridá odsadenie pod obsah. */
export function maCallBar(): boolean {
  return isConfirmed(abex.kontakt.telefonHlavny);
}
