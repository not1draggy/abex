/**
 * Tvar stavu kontaktného formulára.
 *
 * Zámerne mimo app/actions.ts: súbor s 'use server' smie exportovať
 * výhradne asynchrónne funkcie. Hodnota vyvezená odtiaľ dorazí na klienta
 * ako `undefined`.
 */
export type StavFormulara = {
  readonly ok: boolean;
  readonly chyby: Readonly<Record<string, string>>;
  readonly sprava: string | null;
  /**
   * Čo používateľ napísal. Vracia sa späť, aby sa po chybe nemusel
   * text písať odznova — píše ho človek, ktorému práve niekto zomrel.
   */
  readonly hodnoty: Readonly<Record<string, string>>;
};

export const prazdnyStav: StavFormulara = {
  ok: false,
  chyby: {},
  sprava: null,
  hodnoty: {},
};
