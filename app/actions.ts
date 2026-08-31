'use server';

import { z } from 'zod';
import { abex, isConfirmed } from '@/content/abex';
import type { StavFormulara } from '@/lib/formular';

/**
 * §2 Server action + Zod. Žiadna tretia strana.
 * §6 Súhlas so spracovaním je povinný a nesmie byť predvolene zaškrtnutý.
 */
const Sprava = z.object({
  meno: z
    .string()
    .trim()
    .min(2, 'Uveďte, prosím, svoje meno.')
    .max(120, 'Meno je príliš dlhé.'),
  kontakt: z
    .string()
    .trim()
    .min(4, 'Uveďte telefón alebo e-mail, aby sme sa vám mohli ozvať.')
    .max(160, 'Kontakt je príliš dlhý.'),
  sprava: z
    .string()
    .trim()
    .min(10, 'Napíšte, prosím, aspoň pár slov.')
    .max(4000, 'Správa je príliš dlhá.'),
  suhlas: z.literal('on', {
    message: 'Bez súhlasu so spracovaním údajov vám, žiaľ, nemôžeme odpovedať.',
  }),
});

function text(formData: FormData, pole: string): string {
  const v = formData.get(pole);
  return typeof v === 'string' ? v : '';
}

export async function odoslatSpravu(
  _predchadzajuci: StavFormulara,
  formData: FormData,
): Promise<StavFormulara> {
  const hodnoty = {
    meno: text(formData, 'meno'),
    kontakt: text(formData, 'kontakt'),
    sprava: text(formData, 'sprava'),
  };

  const vysledok = Sprava.safeParse({
    meno: formData.get('meno'),
    kontakt: formData.get('kontakt'),
    sprava: formData.get('sprava'),
    suhlas: formData.get('suhlas'),
  });

  if (!vysledok.success) {
    const chyby: Record<string, string> = {};
    for (const problem of vysledok.error.issues) {
      const pole = problem.path[0];
      if (typeof pole === 'string' && !chyby[pole]) chyby[pole] = problem.message;
    }
    return { ok: false, chyby, sprava: null, hodnoty };
  }

  // Doručenie správy potrebuje potvrdenú e-mailovú adresu z §1. Kým ju
  // nemáme, formulár správu neprijíma — radšej zrozumiteľná chyba ako
  // dojem, že správa odišla do prázdna.
  if (!isConfirmed(abex.kontakt.email)) {
    return {
      ok: false,
      chyby: {},
      sprava: 'Formulár zatiaľ nie je spustený. Kontaktujte nás, prosím, telefonicky.',
      hodnoty,
    };
  }

  // TODO(fáza 4): odoslanie na abex.kontakt.email.value.
  // Po úspechu sa polia zámerne vyprázdnia.
  return {
    ok: true,
    chyby: {},
    sprava: 'Ďakujeme. Ozveme sa vám čo najskôr.',
    hodnoty: {},
  };
}
