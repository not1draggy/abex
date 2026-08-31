import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Číta farebné tokeny priamo z app/globals.css, aby sa styleguide
 * nemohol rozísť so skutočným dizajnovým systémom.
 */
export type ColourToken = { readonly name: string; readonly value: string };

export function readColourTokens(): readonly ColourToken[] {
  const css = readFileSync(join(process.cwd(), 'app', 'globals.css'), 'utf8');
  const theme = css.match(/@theme\s*\{([\s\S]*?)\n\}/);
  if (!theme?.[1]) throw new Error('Blok @theme sa v app/globals.css nenašiel.');

  const tokens: ColourToken[] = [];
  const pattern = /--color-([a-z0-9-]+):\s*([^;]+);/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(theme[1])) !== null) {
    const name = match[1];
    const value = match[2];
    if (name && value) tokens.push({ name, value: value.trim() });
  }
  return tokens;
}
