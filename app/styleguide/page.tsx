import type { Metadata } from 'next';
import { pendingFields } from '@/content/abex';
import { verdict } from '@/lib/contrast';
import { readColourTokens } from '@/lib/tokens';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Dizajnový systém — ABEX s. r. o.',
  robots: { index: false, follow: false },
};

/** Slovenský pangram — overuje všetky diakritické znaky v podmnožine písma. */
const PANGRAM =
  'Kŕdeľ šťastných ďatľov učí pri ústí Váhu mĺkveho koňa obhrýzať kôru a žrať čerstvé mäso.';

const TYPE_SCALE = [
  { cls: 'type-display', label: 'display', desktop: '76 / 1.02 / −0.02em', mobile: '40 / 1.08 / −0.015em' },
  { cls: 'type-h1', label: 'h1', desktop: '56 / 1.06 / −0.015em', mobile: '34 / 1.12' },
  { cls: 'type-h2', label: 'h2', desktop: '40 / 1.12 / −0.01em', mobile: '27 / 1.18' },
  { cls: 'type-h3', label: 'h3', desktop: '26 / 1.25', mobile: '21 / 1.3' },
  { cls: 'type-lead', label: 'lead', desktop: '21 / 1.6', mobile: '19 / 1.6' },
  { cls: 'type-body', label: 'body', desktop: '18 / 1.65', mobile: '17 / 1.65' },
  { cls: 'type-small', label: 'small', desktop: '15 / 1.55', mobile: '14 / 1.5' },
  { cls: 'type-micro', label: 'micro', desktop: '13 / 1.4', mobile: '13 / 1.4' },
] as const;

const CONTRAST_PAIRS = [
  ['ink', 'paper'],
  ['ink-soft', 'paper'],
  ['stone', 'paper'],
  ['ink', 'bone'],
  ['ink-soft', 'bone'],
  ['stone', 'bone'],
  ['paper', 'evergreen'],
  ['bone', 'evergreen'],
  ['bone', 'evergreen-hi'],
] as const;

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 176, 240] as const;

export default function Styleguide() {
  const tokens = readColourTokens();
  const hex = new Map(tokens.map((t) => [t.name, t.value]));
  const missing = pendingFields();

  return (
    <main>
      <header className="container-page band-minor">
        <h1 className="type-h1">Dizajnový systém</h1>
        <p className="type-lead mt-6">
          Referenčná stránka pre §3 zadania. Deväť farieb, jedno písmo, jedna vlasová
          linka. Nie je súčasťou verejného webu.
        </p>
      </header>

      <hr className="rule" />

      {/* ---------------------------------------------------------- */}
      <section className="container-page band-minor">
        <h2 className="type-h2">Farby</h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-5">
          {tokens.map((token) => (
            <li key={token.name}>
              <div
                className="h-24 w-full border border-[var(--rule)]"
                style={{
                  backgroundColor: token.name.startsWith('rule')
                    ? token.name === 'rule-dark'
                      ? 'var(--evergreen)'
                      : 'var(--paper)'
                    : `var(--color-${token.name})`,
                }}
              >
                {token.name.startsWith('rule') ? (
                  <span
                    className="block h-px w-full"
                    style={{
                      marginTop: '47px',
                      backgroundColor: `var(--color-${token.name})`,
                    }}
                  />
                ) : null}
              </div>
              <p className="type-micro mt-3 font-semibold">--{token.name}</p>
              <p className="type-micro text-[var(--stone)]">{token.value}</p>
            </li>
          ))}
        </ul>
      </section>

      <hr className="rule" />

      {/* ---------------------------------------------------------- */}
      <section className="container-page band-minor">
        <h2 className="type-h2">Kontrast (WCAG 2.1)</h2>
        <p className="type-body mt-6">
          Dôkaz k §8. Bežný text vyžaduje 4,5:1, veľký text 3:1.
        </p>
        {/* Vodorovne rolovateľná oblasť musí byť dosiahnuteľná klávesnicou. */}
        <div
          className="mt-12 overflow-x-auto"
          tabIndex={0}
          role="region"
          aria-label="Tabuľka kontrastných pomerov"
        >
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--rule)]">
                <th className="type-small py-3 pr-6 font-semibold text-[var(--ink)]">Kombinácia</th>
                <th className="type-small py-3 pr-6 font-semibold text-[var(--ink)]">Pomer</th>
                <th className="type-small py-3 pr-6 font-semibold text-[var(--ink)]">Text 4,5:1</th>
                <th className="type-small py-3 font-semibold text-[var(--ink)]">Veľký 3:1</th>
              </tr>
            </thead>
            <tbody>
              {CONTRAST_PAIRS.map(([fg, bg]) => {
                const f = hex.get(fg);
                const b = hex.get(bg);
                if (!f || !b) return null;
                const v = verdict(f, b);
                return (
                  <tr key={`${fg}-${bg}`} className="border-b border-[var(--rule)]">
                    <td className="type-small py-3 pr-6 text-[var(--ink)]">
                      <span
                        className="mr-3 inline-block px-2 py-1"
                        style={{ backgroundColor: b, color: f }}
                      >
                        Aa
                      </span>
                      {fg} na {bg}
                    </td>
                    <td className="type-small py-3 pr-6 text-[var(--ink)]">
                      {v.ratio.toFixed(2).replace('.', ',')}:1
                    </td>
                    <td className="type-small py-3 pr-6 text-[var(--ink)]">
                      {v.body ? 'vyhovuje' : 'nevyhovuje'}
                    </td>
                    <td className="type-small py-3 text-[var(--ink)]">
                      {v.large ? 'vyhovuje' : 'nevyhovuje'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="type-small mt-6 max-w-[68ch]">
          Pôvodná hodnota --stone #746F66 mala na --paper pomer 3,89:1 a na bežný text
          nevyhovovala. Podľa §8 je stlmená na #666158. Odôvodnenie v docs/DESIGN.md.
        </p>
      </section>

      <hr className="rule" />

      {/* ---------------------------------------------------------- */}
      <section className="container-page band-minor">
        <h2 className="type-h2">Typografia</h2>
        <p className="type-body mt-6">
          Source Serif 4, variabilné, osi wght 400–600 a opsz 8–60. Jedno písmo na
          všetko vrátane tlačidiel. Druhé písmo (Inter Tight) sa neposiela — viď
          docs/DESIGN.md.
        </p>
        <div className="mt-12 flex flex-col gap-12">
          {TYPE_SCALE.map((step) => (
            <div key={step.label}>
              <p className="type-micro text-[var(--stone)]">
                {step.label} — mobil {step.mobile} · desktop {step.desktop}
              </p>
              <p className={`${step.cls} mt-3`}>{PANGRAM}</p>
            </div>
          ))}
          <div>
            <p className="type-micro text-[var(--stone)]">váhy — 400 a 600, nič iné</p>
            <p className="type-h3 mt-3 font-normal">Ľútosť a dôvera — 400</p>
            <p className="type-h3 font-semibold">Ľútosť a dôvera — 600</p>
          </div>
        </div>
      </section>

      <hr className="rule" />

      {/* ---------------------------------------------------------- */}
      <section className="container-page band-minor">
        <h2 className="type-h2">Akcie</h2>
        <p className="type-body mt-6">
          Rádius 4px má len to, čo sa dá stlačiť. Všetko ostatné má rádius 0.
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-8">
          <a className="cta-call" href="tel:+421000000000">
            Zavolať
          </a>
          <a className="cta-write" href="#napisat">
            Napísať nám
          </a>
        </div>
        <p className="type-small mt-6">
          Telefónne číslo v ukážke je zástupné. Skutočné číslo príde z content/abex.ts.
        </p>
      </section>

      {/* ---------------------------------------------------------- */}
      <section className="on-dark">
        <div className="container-page band-minor">
          <h2 className="type-h2">Tmavý pás</h2>
          <p className="type-lead mt-6">
            Hĺbka vzniká výmenou podkladu, nie tieňom. Na tmavom páse je text --bone
            a linka --rule-dark.
          </p>
          <hr className="rule my-12" />
          <div className="flex flex-wrap items-center gap-8">
            <a className="cta-call" href="tel:+421000000000">
              Zavolať
            </a>
            <a className="cta-write" href="#napisat">
              Napísať nám
            </a>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- */}
      <section className="bg-[var(--bone)]">
        <div className="container-page band-minor">
          <h2 className="type-h2">Vyvýšený panel (--bone)</h2>
          <p className="type-body mt-6">
            Striedanie --paper a --bone oddeľuje sekcie bez jedinej ozdoby.
          </p>
        </div>
      </section>

      <hr className="rule" />

      {/* ---------------------------------------------------------- */}
      <section className="container-page band-minor">
        <h2 className="type-h2">Priestor</h2>
        <ul className="mt-12 flex flex-col gap-4">
          {SPACING.map((step) => (
            <li key={step} className="flex items-center gap-6">
              <span className="type-micro w-12 shrink-0 text-[var(--stone)]">{step}</span>
              <span
                className="block h-4 bg-[var(--evergreen)]"
                style={{ width: `${step}px`, maxWidth: '100%' }}
              />
            </li>
          ))}
        </ul>
      </section>

      <hr className="rule" />

      {/* ---------------------------------------------------------- */}
      <section className="container-page band-minor">
        <h2 className="type-h2">Stav §1</h2>
        <p className="type-body mt-6">
          Nepotvrdené údaje blokujú stavbu sekcií, ktoré na nich stoja. Doplnenie
          znamená zmenu <code>pending(…)</code> na <code>confirmed(…)</code> v
          content/abex.ts.
        </p>
        <p className="type-h3 mt-12">Nepotvrdených údajov: {missing.length}</p>
        <ul className="mt-6 flex max-w-[68ch] flex-col">
          {missing.map((field) => (
            <li key={field} className="type-small border-b border-[var(--rule)] py-3">
              {field}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
