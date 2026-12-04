import type { Lang, Strings } from './types';
import { t as pt } from './pt';
import { t as en } from './en';

export type { Lang, Strings };

export function getStrings(lang: Lang): Strings {
  return lang === 'en' ? en : pt;
}

export function homePath(lang: Lang): string {
  return lang === 'en' ? '/en/' : '/';
}
