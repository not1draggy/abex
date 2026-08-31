# ABEX s. r. o. — web

Pohrebná a súvisiaca služba. Next.js 15 (App Router), TypeScript `strict`,
Tailwind v4. Jazyk webu: slovenčina.

## Stav

Web je **postavený a nasaditeľný**, ale ešte **nie je pripravený na
spustenie naostro**. Chýbajú fakty od klienta (§1 zadania). Všade, kde má
byť skutočný údaj, je viditeľná značka „Doplní klient: …“. Žiadny údaj sa
nevymýšľa.

Kým chýba čo len jeden kritický údaj:

- `robots.txt` zakazuje indexovanie a v hlavičke je `noindex`,
- kontaktný formulár správu neprijme a slušne odkáže na telefón,
- `pnpm readiness` skončí chybou.

Po doplnení údajov sa všetko zapne samo — nič netreba prepínať ručne.

```bash
pnpm readiness    # čo ešte chýba do spustenia
```

## Doplnenie údajov

Všetky fakty žijú v `content/abex.ts` a nikde inde. Doplnenie znamená
zmeniť `pending('…')` na `confirmed(…)`:

```ts
// pred
telefonHlavny: pending('Hlavný telefón'),
// po
telefonHlavny: confirmed('+421 55 123 45 67'),
```

Nepotvrdený údaj sa **nedá vykresliť**:

- typovo — `PendingValue` nie je `ReactNode`, TypeScript to odmietne,
- za behu — `fact()` vyhodí výnimku a build statických stránok zlyhá.

## Nasadenie na Vercel

1. Na [vercel.com/new](https://vercel.com/new) importujte tento repozitár.
2. Framework sa rozpozná sám (Next.js). Žiadne premenné prostredia
   nie sú potrebné.
3. Deploy.

Meranie návštevnosti (Vercel Analytics, bez cookies) sa zapne automaticky
až na Vercele — lokálne sa zámerne nenačítava, aby nerobilo 404 v konzole.

## Spustenie lokálne

```bash
pnpm install
pnpm dev
```

## Brána kvality (§9)

```bash
pnpm build
pnpm start &
node scripts/shots.mjs                # screenshoty, pretečenie, chyby konzoly
pnpm a11y                             # axe-core na všetkých cestách
pnpm typecheck
```

Pomocné:

```bash
node scripts/slices.mjs /kontakt      # dlhú stránku nakrája na čitateľné pásy
```

## Štruktúra

```
content/abex.ts        fakty o firme — jediný zdroj pravdy
content/prvaPomoc.ts   postup po úmrtí + časté otázky
content/postup.ts      priebeh spolupráce
content/navigacia.ts   cesty a popisky
app/globals.css        dizajnové tokeny (§3) a komponentové triedy
lib/pripravenost.ts    kritické údaje, noindex a základ URL
docs/DESIGN.md         odchýlky od zadania a ich odôvodnenie
/styleguide            dizajnový systém (neindexuje sa)
```
