import Link from 'next/link';
import { abex, fact } from '@/content/abex';
import { hlavnaNavigacia } from '@/content/navigacia';

/**
 * Bez JavaScriptu. Žiadne rozbaľovacie menu — na mobile sa navigácia
 * jednoducho zalomí. Kto práve niekoho stratil, nehľadá menu, hľadá číslo;
 * to nesie lišta v spodnej časti obrazovky.
 */
export function Header() {
  return (
    <header className="site-header" data-section="header">
      <div className="container-page site-header__inner">
        <Link href="/" className="site-header__meno">
          {fact(abex.identita.obchodneMeno)}
        </Link>
        <nav aria-label="Hlavná navigácia">
          <ul className="site-nav">
            {hlavnaNavigacia.map((s) => (
              <li key={s.cesta}>
                <Link href={s.cesta}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
