export type Lang = 'pt' | 'en';

export interface Strings {
  htmlLang: string;
  meta: { title: string; description: string };
  ids: { projects: string; services: string; journey: string; contact: string };
  nav: {
    label: string;
    projects: string;
    services: string;
    journey: string;
    contact: string;
    cta: string;
    menu: string;
    otherLang: { label: string; href: string; hreflang: string; name: string };
  };
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    lead: string;
    primary: string;
    secondary: string;
    cv: string;
    photoAlt: string;
  };
  footer: { rights: string };
  projects: { title: string; lead: string; code: string };
}
