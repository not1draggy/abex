/**
 * Čo musí byť potvrdené, aby sa web dal spustiť naostro.
 *
 * Nie je to brána vývoja — rozostavaný web sa buildne aj bez týchto údajov.
 * Je to poistka proti nasadeniu pohrebnej služby bez telefónneho čísla.
 *
 *   node --experimental-strip-types scripts/readiness.mjs
 */
import { abex, isConfirmed } from '../content/abex.ts';

const KRITICKE = [
  ['Hlavný telefón', abex.kontakt.telefonHlavny],
  ['E-mail', abex.kontakt.email],
  ['Otváracie hodiny', abex.kontakt.otvaracieHodiny],
  ['Sídlo', abex.miesto.sidlo],
  ['Spádová oblasť', abex.miesto.spadovaOblast],
  ['Zoznam služieb', abex.sluzby],
  ['IČO', abex.identita.ico],
  ['DIČ', abex.identita.dic],
  ['IČ DPH', abex.identita.icDph],
  ['Zápis v OR SR', abex.identita.zapis],
  ['Doména', abex.online.domena],
];

const chyba = KRITICKE.filter(([, f]) => !isConfirmed(f)).map(([n]) => n);

if (chyba.length === 0) {
  console.log('Pripravené na spustenie: všetky kritické údaje sú potvrdené.');
  process.exit(0);
}

console.error(`NIE JE pripravené na spustenie. Chýba ${chyba.length} kritických údajov:`);
for (const n of chyba) console.error(`  - ${n}`);
process.exit(1);
