/**
 * Miesto pre údaj, ktorý klient zatiaľ nepotvrdil.
 *
 * Zámerne je vidieť. Nikdy sa nesmie stať, že sa prázdne miesto vydá za
 * skutočný údaj — a nikdy sa doň nedoplní vymyslená hodnota. Keď údaj
 * pribudne do content/abex.ts, značka zmizne sama.
 */
export function Doplnit({ co }: { co: string }) {
  return <span className="doplnit">Doplní klient: {co}</span>;
}
