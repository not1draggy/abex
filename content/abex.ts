/**
 * ABEX s. r. o. — JEDINÝ ZDROJ PRAVDY.
 *
 * Každý fakt o firme žije tu a nikde inde. Žiadny komponent nesmie mať fakt
 * natvrdo napísaný v kóde.
 *
 * Údaj, ktorý klient nepotvrdil, je `pending(...)`. Taký údaj sa nedá vykresliť:
 *   1. typovo  — `PendingValue` nie je `ReactNode`, TypeScript vykreslenie odmietne,
 *   2. za behu — `fact()` vyhodí výnimku, čím zlyhá build (stránky sú statické).
 *
 * Doplnenie údaja = zmena `pending('…')` na `confirmed(…)`. Nič iné.
 */

declare const PENDING_BRAND: unique symbol;

/** Hodnota nepotvrdeného údaja. Zámerne sa nedá vykresliť ani použiť ako text. */
export type PendingValue = {
  readonly [PENDING_BRAND]: 'Nepotvrdený údaj — pozri §1 zadania';
};

export type Confirmed<T> = { readonly state: 'confirmed'; readonly value: T };
export type Pending = {
  readonly state: 'pending';
  readonly value: PendingValue;
  readonly field: string;
};

/** Fakt: buď potvrdený klientom, alebo čaká na doplnenie. */
export type Fact<T> = Confirmed<T> | Pending;

const NOT_CONFIRMED = undefined as unknown as PendingValue;

export function confirmed<T>(value: T): Confirmed<T> {
  return Object.freeze({ state: 'confirmed' as const, value });
}

export function pending(field: string): Pending {
  return Object.freeze({ state: 'pending' as const, value: NOT_CONFIRMED, field });
}

export function isConfirmed<T>(f: Fact<T>): f is Confirmed<T> {
  return f.state === 'confirmed';
}

/**
 * Vráti potvrdenú hodnotu. Ak údaj chýba, zhodí build.
 * Použi len vnútri vetvy, kde už vieš, že údaj existuje (`isConfirmed`).
 */
export function fact<T>(f: Fact<T>): T {
  if (f.state !== 'confirmed') {
    throw new Error(
      `ABEX: pokus o vykreslenie nepotvrdeného údaja „${f.field}“. ` +
        'Doplň ho v content/abex.ts (§1 zadania), alebo sekciu nevykresľuj.',
    );
  }
  return f.value;
}

/* ------------------------------------------------------------------ */
/* Typy obsahu                                                         */
/* ------------------------------------------------------------------ */

export type Zapis = {
  /** napr. „Obchodný register Mestského súdu Košice“ */
  readonly sud: string;
  /** napr. „Sro“ */
  readonly oddiel: string;
  /** napr. „12345/V“ */
  readonly vlozka: string;
};

export type Konatel = {
  readonly meno: string;
  /** Klient musí výslovne súhlasiť s uvedením mena na webe. */
  readonly zverejnitNaWebe: boolean;
};

export type Adresa = {
  readonly ulica: string;
  readonly mesto: string;
  readonly psc: string;
  /** Presné znenie podľa OR SR, ak sa líši od zobrazovaného tvaru. */
  readonly uradneZnenie?: string;
};

export type OtvaraciDen = {
  /** „Pondelok“ … „Nedeľa“ */
  readonly den: string;
  /** „08:00 – 16:00“, alebo `null` ak zatvorené. */
  readonly hodiny: string | null;
};

export type Sluzba = {
  readonly slug: string;
  readonly nazov: string;
  /** Jedna veta. Bez predaja, bez superlatívov. */
  readonly popis: string;
};

export type Cennik = {
  readonly zverejnit: boolean;
  readonly poznamka: string;
  readonly polozky: readonly { readonly nazov: string; readonly cena: string }[];
};

export type AbexContent = {
  readonly identita: {
    readonly obchodneMeno: Fact<string>;
    readonly ico: Fact<string>;
    readonly dic: Fact<string>;
    /** `null` = firma nie je platcom DPH (potvrdené), nie „nevieme“. */
    readonly icDph: Fact<string | null>;
    readonly zapis: Fact<Zapis>;
    readonly konatel: Fact<Konatel>;
    readonly rokVzniku: Fact<number>;
  };
  readonly miesto: {
    readonly sidlo: Fact<Adresa>;
    /** Kancelária, ak sa líši od sídla. Ide do kontaktov a na mapu. */
    readonly prevadzka: Fact<Adresa | null>;
    readonly spadovaOblast: Fact<string>;
  };
  readonly kontakt: {
    readonly telefonHlavny: Fact<string>;
    /** `null` = non-stop linka neexistuje (potvrdené klientom). */
    readonly nonstopLinka: Fact<string | null>;
    readonly email: Fact<string>;
    readonly otvaracieHodiny: Fact<readonly OtvaraciDen[]>;
    /** Potvrdené klientom. Bez potvrdenia sa 24/7 nesmie nikde objaviť. */
    readonly nonstopPrevozZosnulych: Fact<boolean>;
  };
  readonly online: {
    readonly googleBusinessProfile: Fact<string | null>;
    readonly domena: Fact<string>;
    readonly logo: Fact<string | null>;
    readonly fotografie: Fact<readonly string[]>;
  };
  readonly sluzby: Fact<readonly Sluzba[]>;
  readonly cennik: Fact<Cennik>;
};

/* ------------------------------------------------------------------ */
/* §1 — FAKTY                                                          */
/* ------------------------------------------------------------------ */

export const abex: AbexContent = Object.freeze({
  identita: Object.freeze({
    obchodneMeno: confirmed('ABEX s. r. o.'),
    ico: pending('IČO'),
    dic: pending('DIČ'),
    icDph: pending('IČ DPH (alebo potvrdenie, že firma nie je platcom DPH)'),
    zapis: pending('Zápis v OR SR (súd, oddiel, vložka)'),
    konatel: pending('Konateľ (meno + súhlas so zverejnením)'),
    rokVzniku: pending('Rok vzniku'),
  }),
  miesto: Object.freeze({
    sidlo: pending('Sídlo (presne ako v OR SR)'),
    prevadzka: pending('Prevádzka / kancelária (alebo potvrdenie, že je zhodná so sídlom)'),
    spadovaOblast: pending('Spádová oblasť'),
  }),
  kontakt: Object.freeze({
    telefonHlavny: pending('Hlavný telefón'),
    // Klient potvrdil, že non-stop linka existuje. Chýba samotné číslo.
    nonstopLinka: pending('Non-stop linka — ČÍSLO (existencia linky potvrdená klientom)'),
    email: pending('E-mail'),
    otvaracieHodiny: pending('Otváracie hodiny kancelárie (po dňoch)'),
    nonstopPrevozZosnulych: confirmed(true),
  }),
  online: Object.freeze({
    googleBusinessProfile: pending('Google Business Profile (URL, alebo že neexistuje)'),
    domena: pending('Doména'),
    logo: pending('Logo (súbor, alebo že nemajú)'),
    fotografie: pending('Existujúce fotografie (áno + zdroj / nie)'),
  }),
  sluzby: pending('Zoznam služieb potvrdený klientom'),
  cennik: pending('Orientačný cenník (zverejniť áno/nie — a čo presne)'),
});

/* ------------------------------------------------------------------ */
/* Nástroje                                                            */
/* ------------------------------------------------------------------ */

/** Vráti názvy všetkých údajov, ktoré klient zatiaľ nepotvrdil. */
export function pendingFields(node: unknown = abex, out: string[] = []): readonly string[] {
  if (node === null || typeof node !== 'object') return out;
  const rec = node as Record<string, unknown>;
  if (rec['state'] === 'pending' && typeof rec['field'] === 'string') {
    out.push(rec['field']);
    return out;
  }
  for (const value of Object.values(rec)) pendingFields(value, out);
  return out;
}

/** Je sekcia postavená na týchto údajoch zostaviteľná? */
export function allConfirmed(...facts: readonly Fact<unknown>[]): boolean {
  return facts.every(isConfirmed);
}
