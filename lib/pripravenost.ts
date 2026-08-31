import { abex, allConfirmed, isConfirmed } from '@/content/abex';

/**
 * Kým chýbajú kritické údaje, web sa nesmie dostať do vyhľadávačov.
 * Vyhľadávač by inak zaindexoval stránku pohrebnej služby bez telefónu.
 * Po doplnení §1 sa `noindex` vypne sám.
 */
export function pripravenyNaSpustenie(): boolean {
  return allConfirmed(
    abex.kontakt.telefonHlavny,
    abex.kontakt.email,
    abex.kontakt.otvaracieHodiny,
    abex.miesto.sidlo,
    abex.miesto.spadovaOblast,
    abex.sluzby,
    abex.identita.ico,
    abex.identita.dic,
    abex.identita.icDph,
    abex.identita.zapis,
    abex.online.domena,
  );
}

/** Základ pre absolútne URL. Kým nie je doména, používa sa lokálna. */
export function zakladnaUrl(): string {
  const d = abex.online.domena;
  if (!isConfirmed(d)) return 'http://localhost:3000';
  return d.value.startsWith('http') ? d.value : `https://${d.value}`;
}
