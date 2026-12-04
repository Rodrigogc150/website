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
  contact: {
    title: string;
    lead: string;
    name: string;
    email: string;
    topic: string;
    topics: string[];
    message: string;
    messageHint: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    direct: string;
  };
  footer: { rights: string };
  projects: { title: string; lead: string; code: string };
  services: {
    title: string;
    lead: string;
    items: { icon: 'web' | 'app' | 'auto' | 'ai'; title: string; text: string; proof: string }[];
    offerTitle: string;
    offerText: string;
    cta: string;
  };
  journey: {
    title: string;
    items: {
      period: string;
      title: string;
      place: string;
      text: string;
      areas?: { name: string; courses: string }[];
      highlights?: string;
    }[];
  };
}
