import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Lang } from '../i18n';

export function cvHref(lang: Lang): string | null {
  const file = `cv-${lang}.pdf`;
  return existsSync(join(process.cwd(), 'public', 'cv', file)) ? `/cv/${file}` : null;
}
