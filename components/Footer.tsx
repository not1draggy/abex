import Link from 'next/link';
import type { ReactNode } from 'react';
import { abex, fact, isConfirmed } from '@/content/abex';
import { hlavnaNavigacia, ochranaUdajov } from '@/content/navigacia';
import { Doplnit } from './Doplnit';

/**
 * §6 Povinné údaje. Nepotvrdený údaj sa nikdy nenahrádza výplňou —
 * ukáže sa ako značka „doplní klient“, aby bolo na prvý pohľad jasné,
 * čo ešte chýba.
 */
export function Footer() {
  const { identita, miesto, kontakt } = abex;

  const kontaktPolozky: ReactNode[] = [
    isConfirmed(miesto.sidlo) ? (
      <li key="sidlo">
        {miesto.sidlo.value.ulica}, {miesto.sidlo.value.psc} {miesto.sidlo.value.mesto}
      </li>
    ) : (
      <li key="sidlo">
        <Doplnit co="sídlo" />
      </li>
    ),
    isConfirmed(kontakt.telefonHlavny) ? (
      <li key="tel">
        <a href={`tel:${kontakt.telefonHlavny.value.replace(/\s/g, '')}`}>
          {kontakt.telefonHlavny.value}
        </a>
      </li>
    ) : (
      <li key="tel">
        <Doplnit co="telefón" />
      </li>
    ),
    isConfirmed(kontakt.email) ? (
      <li key="mail">
        <a href={`mailto:${kontakt.email.value}`}>{kontakt.email.value}</a>
      </li>
    ) : (
      <li key="mail">
        <Doplnit co="e-mail" />
      </li>
    ),
  ];

  const firemnePolozky: ReactNode[] = [
    isConfirmed(identita.ico) ? (
      <li key="ico">IČO: {identita.ico.value}</li>
    ) : (
      <li key="ico">
        <Doplnit co="IČO" />
      </li>
    ),
    isConfirmed(identita.dic) ? (
      <li key="dic">DIČ: {identita.dic.value}</li>
    ) : (
      <li key="dic">
        <Doplnit co="DIČ" />
      </li>
    ),
    isConfirmed(identita.icDph) ? (
      <li key="dph">
        {identita.icDph.value === null ? 'Nie sme platcami DPH.' : `IČ DPH: ${identita.icDph.value}`}
      </li>
    ) : (
      <li key="dph">
        <Doplnit co="IČ DPH" />
      </li>
    ),
    isConfirmed(identita.zapis) ? (
      <li key="zapis">
        {identita.zapis.value.sud}, oddiel {identita.zapis.value.oddiel}, vložka č.{' '}
        {identita.zapis.value.vlozka}
      </li>
    ) : (
      <li key="zapis">
        <Doplnit co="zápis v OR SR" />
      </li>
    ),
  ];

  return (
    <footer className="site-footer" data-section="footer">
      <div className="container-page band-minor" data-anim="footer">
        <p className="type-h3">{fact(identita.obchodneMeno)}</p>

        <div className="site-footer__grid">
          <div>
            <h2 className="type-small site-footer__nadpis">Kontakt</h2>
            <ul className="site-footer__zoznam">{kontaktPolozky}</ul>
          </div>

          <div>
            <h2 className="type-small site-footer__nadpis">Stránky</h2>
            <ul className="site-footer__zoznam">
              {hlavnaNavigacia.map((s) => (
                <li key={s.cesta}>
                  <Link href={s.cesta}>{s.label}</Link>
                </li>
              ))}
              <li>
                <Link href={ochranaUdajov.cesta}>{ochranaUdajov.label}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="type-small site-footer__nadpis">Firemné údaje</h2>
            <ul className="site-footer__zoznam">{firemnePolozky}</ul>
          </div>
        </div>

        <p className="type-micro site-footer__dozor">
          Orgán dozoru: Slovenská obchodná inšpekcia (SOI), Inšpektorát SOI pre Košický kraj.
        </p>
      </div>
    </footer>
  );
}
