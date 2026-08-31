'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { odoslatSpravu } from '@/app/actions';
import { prazdnyStav } from '@/lib/formular';

/**
 * Funguje aj bez JavaScriptu — server action spracuje bežné odoslanie
 * formulára. S JS pribudne len stav odosielania.
 */
export function KontaktnyFormular() {
  const [stav, akcia, prebieha] = useActionState(odoslatSpravu, prazdnyStav);

  return (
    <form action={akcia} className="formular" noValidate>
      {stav.sprava ? (
        <p className={stav.ok ? 'formular__odkaz' : 'formular__odkaz formular__odkaz--chyba'} role="status">
          {stav.sprava}
        </p>
      ) : null}

      <div className="pole">
        <label className="pole__label" htmlFor="meno">
          Vaše meno
        </label>
        <input
          className="pole__vstup"
          id="meno"
          name="meno"
          type="text"
          autoComplete="name"
          defaultValue={stav.hodnoty['meno'] ?? ''}
          required
          aria-describedby={stav.chyby['meno'] ? 'chyba-meno' : undefined}
          aria-invalid={stav.chyby['meno'] ? true : undefined}
        />
        {stav.chyby['meno'] ? (
          <p className="pole__chyba" id="chyba-meno">
            {stav.chyby['meno']}
          </p>
        ) : null}
      </div>

      <div className="pole">
        <label className="pole__label" htmlFor="kontakt">
          Telefón alebo e-mail
        </label>
        <input
          className="pole__vstup"
          id="kontakt"
          name="kontakt"
          type="text"
          autoComplete="tel"
          defaultValue={stav.hodnoty['kontakt'] ?? ''}
          required
          aria-describedby={stav.chyby['kontakt'] ? 'chyba-kontakt' : undefined}
          aria-invalid={stav.chyby['kontakt'] ? true : undefined}
        />
        {stav.chyby['kontakt'] ? (
          <p className="pole__chyba" id="chyba-kontakt">
            {stav.chyby['kontakt']}
          </p>
        ) : null}
      </div>

      <div className="pole">
        <label className="pole__label" htmlFor="sprava">
          S čím vám môžeme pomôcť
        </label>
        <textarea
          className="pole__vstup pole__vstup--viacriadkovy"
          id="sprava"
          name="sprava"
          rows={6}
          defaultValue={stav.hodnoty['sprava'] ?? ''}
          required
          aria-describedby={stav.chyby['sprava'] ? 'chyba-sprava' : undefined}
          aria-invalid={stav.chyby['sprava'] ? true : undefined}
        />
        {stav.chyby['sprava'] ? (
          <p className="pole__chyba" id="chyba-sprava">
            {stav.chyby['sprava']}
          </p>
        ) : null}
      </div>

      <div className="pole pole--suhlas">
        <input
          className="pole__zaskrtavatko"
          id="suhlas"
          name="suhlas"
          type="checkbox"
          aria-describedby={stav.chyby['suhlas'] ? 'chyba-suhlas' : undefined}
          aria-invalid={stav.chyby['suhlas'] ? true : undefined}
        />
        <label className="pole__label pole__label--suhlas" htmlFor="suhlas">
          Súhlasím so spracovaním osobných údajov na účel odpovede na túto správu.
          Podrobnosti nájdete v{' '}
          <Link href="/ochrana-osobnych-udajov">ochrane osobných údajov</Link>.
        </label>
        {stav.chyby['suhlas'] ? (
          <p className="pole__chyba" id="chyba-suhlas">
            {stav.chyby['suhlas']}
          </p>
        ) : null}
      </div>

      <button className="cta-call formular__odoslat" type="submit" disabled={prebieha}>
        {prebieha ? 'Odosielam…' : 'Odoslať správu'}
      </button>
    </form>
  );
}
