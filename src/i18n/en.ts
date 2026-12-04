import type { Strings } from './types';

export const t: Strings = {
  htmlLang: 'en',
  meta: {
    title: 'Rodrigo Garcia Cardoso · Artificial Intelligence and Data Science',
    description:
      'Computer engineer and MSc student in Data Science and Engineering. Explainable AI for cybersecurity, plus websites, apps and automation for businesses.',
  },
  ids: { projects: 'projects', services: 'services', journey: 'journey', contact: 'contact' },
  nav: {
    label: 'Main navigation',
    projects: 'Projects',
    services: 'Services',
    journey: 'Journey',
    contact: 'Contact',
    cta: 'Get in touch',
    menu: 'Open menu',
    otherLang: { label: 'PT', href: '/', hreflang: 'pt-PT', name: 'Português' },
  },
  hero: {
    eyebrow: 'Artificial Intelligence · Data Science · Cybersecurity',
    titleBefore: 'I build AI systems you can ',
    titleAccent: 'understand',
    titleAfter: '.',
    lead: "I'm a computer engineer and MSc student in Data Science and Engineering at UTAD, focused on explainable AI. I also help businesses put technology to work: websites, apps and smart automation.",
    primary: 'See projects',
    secondary: 'Work with me',
    cv: 'Download CV',
    photoAlt: 'Photo of Rodrigo Garcia Cardoso',
  },
  contact: {
    title: "Let's talk",
    lead: "Have a project, an idea or an opportunity? Write to me and I'll usually reply within 48 hours.",
    name: 'Name',
    email: 'Email',
    topic: 'Topic',
    topics: ['Website', 'App', 'Automation', 'Artificial Intelligence', 'Job opportunity', 'Other'],
    message: 'Message',
    messageHint: 'Tell me what you need in a few lines.',
    send: 'Send message',
    sending: 'Sending…',
    success: "Message sent. Thank you, I'll reply soon.",
    error: "The message couldn't be sent. Try again or write to me directly at",
    direct: 'Or write directly to',
  },
  footer: { rights: 'All rights reserved.' },
  projects: {
    title: 'Selected projects',
    lead: 'MSc and BSc work, from explainable AI to process automation. All the code is on GitHub.',
    code: 'View code',
  },
  services: {
    title: 'Services',
    lead: 'For businesses and professionals who want technology to work for them. Every project is quoted individually, once we understand together what you need.',
    items: [
      { icon: 'web', title: 'Websites', text: 'Fast, good-looking websites that are easy to update, built to bring in customers and work well on mobile.', proof: 'This website is an example of my work.' },
      { icon: 'app', title: 'Apps', text: 'Custom web applications with user accounts, bookings, data management and accessible design.', proof: 'Accessibility evaluated against WCAG (Lighthouse 92).' },
      { icon: 'auto', title: 'Process automation', text: 'Robots that handle repetitive work: invoices, emails, ERP data entry and document reading.', proof: '−81% time per task and zero errors.' },
      { icon: 'ai', title: 'AI solutions', text: 'Assistants, automatic document classification and forecasts built from your business data.', proof: 'My specialisation in the MSc.' },
    ],
    offerTitle: 'Free first conversation',
    offerText: "Tell me how your process works today and I'll tell you what can be improved, with no commitment.",
    cta: 'Tell me about your project',
  },
  journey: {
    title: 'Journey',
    items: [
      { period: '2026 – present', title: 'Dissertation on explainable AI', place: 'MSc · UTAD', text: 'Comparative evaluation of user-oriented explainability techniques applied to threat detection in network traffic.' },
      { period: '2025 – present', title: 'MSc in Data Science and Engineering', place: 'University of Trás-os-Montes and Alto Douro', text: 'Deep learning, machine learning, business intelligence, multi-agent systems and algorithms.' },
      { period: 'Completed in 2025', title: 'BSc in Computer Engineering', place: 'University of Trás-os-Montes and Alto Douro', text: 'Software development, distributed systems, human-computer interaction and process automation.' },
    ],
  },
};
