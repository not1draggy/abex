/**
 * §5.4 Čo nasleduje po zavolaní. Postupnosť — preto je číslovanie
 * na tomto mieste opodstatnené (§3.6 bod 10).
 *
 * Opisuje priebeh z pohľadu rodiny. Jediné tvrdenie o schopnosti ABEXu je
 * non-stop prevoz, ktorý je potvrdený v §1.
 */
export type FazaPostupu = {
  readonly cislo: number;
  readonly nadpis: string;
  readonly popis: string;
};

export const postup: readonly FazaPostupu[] = [
  {
    cislo: 1,
    nadpis: 'Zavoláte',
    popis: 'Kedykoľvek. Povieme vám, čo treba urobiť práve teraz a čo počká.',
  },
  {
    cislo: 2,
    nadpis: 'Prevoz zosnulého',
    popis: 'Prevoz zabezpečujeme non-stop, aj v noci a cez sviatky.',
  },
  {
    cislo: 3,
    nadpis: 'Osobné stretnutie',
    popis: 'Dohodneme termín, miesto a formu obradu. Bez ponáhľania.',
  },
  {
    cislo: 4,
    nadpis: 'Rozlúčka',
    popis: 'V dohodnutý deň. Vy máte čas na rodinu, ostatné je pripravené.',
  },
];
