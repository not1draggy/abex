# ABEX s. r. o. — web

Pohrebná a súvisiaca služba, Košice. Next.js 15 (App Router), TypeScript
`strict`, Tailwind v4. Jazyk webu: slovenčina.

## Stav

**Fáza 0 — základ.** Dizajnový systém, tokeny, písmo a `/styleguide` stoja.
Obsahové sekcie sa nestavajú, kým klient nedoplní fakty z §1 zadania —
momentálne je nepotvrdených **20 údajov**. Zoznam je na `/styleguide`
v sekcii „Stav §1“, alebo cez `pendingFields()` z `content/abex.ts`.

## Spustenie

```bash
pnpm install
pnpm dev
```

## Brána kvality (§9)

```bash
pnpm build
pnpm start &
node scripts/shots.mjs          # screenshoty + kontrola pretečenia a chýb konzoly
node scripts/a11y.mjs / /styleguide
```

Pomocné:

```bash
node scripts/slices.mjs /styleguide   # nakrája dlhú stránku na čitateľné pásy
pnpm typecheck
```

## Fakty

Každý fakt o firme žije v `content/abex.ts` a nikde inde. Nepotvrdený údaj
je `pending(...)` a **nedá sa vykresliť**:

- typovo — `PendingValue` nie je `ReactNode`, TypeScript to odmietne,
- za behu — `fact()` vyhodí výnimku a build statických stránok zlyhá.

Doplnenie údaja znamená zmeniť `pending('…')` na `confirmed(…)`. Nič iné.

## Dokumentácia

`docs/DESIGN.md` — odchýlky od zadania a ich odôvodnenie.
