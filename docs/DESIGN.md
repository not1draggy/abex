# Dizajnové rozhodnutia

Tento dokument eviduje odchýlky od zadania a rozhodnutia, ktoré zadanie
výslovne ponecháva na realizátora. Zadanie je nadradené; čokoľvek tu
uvedené je buď ním vyžiadané, alebo označené ako návrh na odsúhlasenie.

---

## 1. `--stone` zmenená z `#746F66` na `#666158`

**Dôvod: §8 to vyžaduje.** Pôvodná hodnota nespĺňa kontrastný pomer pre bežný text.

| kombinácia | pôvodná | opravená | požiadavka |
| --- | --- | --- | --- |
| `--stone` na `--paper` | 3,89:1 | **4,80:1** | 4,5:1 |
| `--stone` na `--bone` | 4,34:1 | **5,35:1** | 4,5:1 |

§3.2 priraďuje `--stone` štýlom `small` (15/14px) a `micro` (13px) — teda
bežnému textu, ktorý potrebuje 4,5:1. §8 hovorí doslova: „verify `--stone`
on `--paper` and fix if it fails rather than shipping it“.

Nová hodnota je najmenšie stlmenie, ktoré dáva rezervu nad hranicou (4,80:1
namiesto tesných 4,51:1) a zachováva odtieň — v HSL sa mení len svetlosť.
Paleta má stále deväť hodnôt, žiadna nepribudla.

Overenie je súčasťou `/styleguide` a počíta sa za behu z `app/globals.css`,
takže sa nemôže rozísť so skutočnosťou.

## 2. `--stone` sa nesmie použiť na tmavom páse

`--stone` na `--evergreen` má pomer 2,37:1 a nevyhovuje ani pre veľký text.
Desiatu farbu **nepridávame**. Na tmavom páse je text `--bone` (10,28:1)
alebo `--paper` (9,22:1) a hierarchiu robí veľkosť a váha, nie stlmená sivá.
Zabezpečuje to trieda `.on-dark`.

## 3. Druhé písmo (Inter Tight) sa neposiela

§3.2 ho pripúšťa ako voliteľné a hovorí: „If it does not clearly earn its
place, drop it and ship one family.“ Neposielame ho:

- v celom webe by ho niesla len hŕstka mikroprvkov,
- druhá rodina znamená ďalší sieťový prenos proti rozpočtu LCP < 1,8 s,
- jedno serifové písmo na všetko vrátane tlačidiel je bližšie k parte, ktoré
  je podľa §3.0 identitou webu.

Source Serif 4 pokrýva aj telefónne číslo a popisky formulára.

## 4. Písmo: rozsah a podmnožina

Source Serif 4, variabilné, jeden súbor `fonts/SourceSerif4-Variable-subset.woff2`
(~93 kB), self-hostované cez `next/font/local`, s `preload`.

- os `wght` orezaná na **400–600** — §3.2 pripúšťa len tieto dve váhy, takže
  to, čo dizajn zakazuje, sa ani nedistribuuje,
- os `opsz` ponechaná celá **8–60** — `display` potrebuje optickú veľkosť 60,
- znaková sada latin + latin-ext v rozsahu pre slovenčinu (ľ ť ď ĺ ŕ ô ä).

Postup je reprodukovateľný: `scripts/subset-font.py`.

## 5. Zlom typografickej stupnice je 1024px

§3.2 dáva dve sady hodnôt („desktop / mobile“), ale nehovorí, kde sa
prepínajú. Zvolené je **1024px**:

- pri 768px by `display` 76px v stĺpci širokom 672px lámal nadpis do
  neúhľadných riadkov,
- alternatíva — plynulá interpolácia cez `clamp()` — by vyžadovala vymyslieť
  medzihodnoty pre `line-height` a `letter-spacing`, čo zadanie zakazuje.

**Návrh na odsúhlasenie:** tablet (768px) tak dostáva mobilnú stupnicu. Ak
sa to na screenshotoch fázy 2 ukáže ako slabé, treba doplniť tretiu sadu
hodnôt do §3.2 — nevymýšľame ju sami.

## 6. Veľkosti písma v `rem`, nie v `px`

Zadanie ich uvádza v px. Prepočítané sú 1:1 na `rem` pri základe 16px
(76px = 4,75rem), takže vykreslená veľkosť je totožná. Dôvod: v px sa
ignoruje používateľom zväčšené základné písmo, čo je proti cieľu
a11y = 100 v §8. Žiadna hodnota zo zadania sa nemení.

Odstupy zostávajú na 4px mriežke cez Tailwind (`--spacing` = 0,25rem), čím
kroky `4 8 12 16 24 32 48 64 96 128 176 240` vychádzajú presne.

## 7. Vlastné triedy patria do `@layer components`

Tailwind v4 dáva utility do `@layer utilities`. Nevrstvené CSS má prednosť
pred akoukoľvek vrstvou, takže `.rule { margin: 0 }` prebíjalo `my-12` a
linka na tmavom páse sa lepila na text. Základ je preto v `@layer base`,
komponentové triedy v `@layer components`. Utility teraz korektne vyhrávajú.

## 8. axe: rovnaký engine, iný ovládač

§9 predpisuje `pnpm dlx @axe-core/cli`. Ten potrebuje `chromedriver`, ktorý
v tomto prostredí nie je (dostupný je Chromium cez Playwright). Spúšťame
preto identický engine `axe-core` 4.13.0 cez Playwright:
`node scripts/a11y.mjs / /styleguide`. Pravidlá aj výsledky sú rovnaké.

## 9. Playwright je pripnutý na 1.56.0

Prostredie má predinštalovaný Chromium build 1194. Presne ten očakáva
Playwright 1.56.0. Vďaka tomu zostáva `scripts/shots.mjs` doslovne taký,
ako ho predpisuje §9 — bez `executablePath` a bez sťahovania prehliadača.

## 10. Pomôcka `scripts/slices.mjs`

Celostránkový screenshot `/styleguide` má cez 7000px. Na posúdenie
kompozície je nepoužiteľný, preto ho tento skript nakrája na čitateľné pásy
do `.shots/review/`. Je to nástroj na hodnotenie, nie súčasť brány §9.

---

## 11. Nepotvrdené údaje sú vidieť, nie vyplnené

Klient chcel web, ktorý sa dá ukázať. Vymyslené telefónne číslo, IČO alebo
adresa reálnej firmy sú neprípustné (§12.1) — pri prezentácii by ich nikto
neodlíšil od skutočných a mohli by sa dostať naživo.

Riešenie: komponent `Doplnit` vykreslí na mieste údaja viditeľnú značku
„Doplní klient: …“. Primárna akcia (`Zavolat`) ide ešte ďalej — vykreslí
**tvar tlačidla** aj s farbou a rozmermi, len namiesto čísla nesie značku.
Klient tak vidí návrh tak, ako bude vyzerať, a zároveň presne to, čo chýba.
Značky sú zároveň zoznam údajov, ktoré treba na stretnutí vypýtať.

Poistky proti nasadeniu naostro sú tri a všetky sa vypnú samy, len čo
`content/abex.ts` obsahuje potrebné údaje:

1. `lib/pripravenost.ts` → `noindex` v hlavičke a `Disallow: /` v robots.txt,
2. formulár správu neprijme a odkáže na telefón,
3. `pnpm readiness` skončí nenulovým kódom.

## 12. Vercel Analytics len na Vercele

`@vercel/analytics` načítava `/_vercel/insights/script.js`, ktorý existuje
až po nasadení. Lokálne robil 404 v konzole a zhadzoval bránu §9. Skript sa
preto vykresľuje len keď je nastavená premenná `VERCEL`.

## 13. Stav formulára nesmie žiť v súbore so `'use server'`

Súbor s `'use server'` smie exportovať výhradne asynchrónne funkcie.
Vyvezená konštanta `prazdnyStav` dorazila na klienta ako `undefined` a
stránka `/kontakt` padala pri prerenderovaní. Tvar stavu je preto v
`lib/formular.ts`.

Formulár po neúspešnom odoslaní vracia späť aj to, čo používateľ napísal.
Text píše človek, ktorému práve niekto zomrel — nesmie ho písať dvakrát.
Overené s vypnutým aj zapnutým JavaScriptom.
