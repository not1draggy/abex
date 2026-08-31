/** §4 Informačná architektúra. Cesty a popisky na jednom mieste. */

export type Stranka = {
  readonly cesta: string;
  /** Popisok v navigácii. Krátky — na 320px sa navigácia zalamuje. */
  readonly label: string;
  /** Jediný <h1> stránky. */
  readonly h1: string;
};

export const hlavnaNavigacia: readonly Stranka[] = [
  { cesta: '/co-robit-po-umrti', label: 'Čo robiť po úmrtí', h1: 'Čo robiť po úmrtí' },
  { cesta: '/sluzby', label: 'Služby', h1: 'Služby' },
  { cesta: '/o-nas', label: 'O nás', h1: 'O nás' },
  { cesta: '/kontakt', label: 'Kontakt', h1: 'Kontakt' },
];

export const ochranaUdajov: Stranka = {
  cesta: '/ochrana-osobnych-udajov',
  label: 'Ochrana osobných údajov',
  h1: 'Ochrana osobných údajov',
};
