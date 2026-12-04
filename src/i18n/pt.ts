import type { Strings } from './types';

export const t: Strings = {
  htmlLang: 'pt-PT',
  meta: {
    title: 'Rodrigo Garcia Cardoso · Inteligência Artificial e Data Science',
    description:
      'Engenheiro informático e mestrando em Engenharia e Ciência de Dados. IA explicável para cibersegurança, e sites, apps e automações para empresas.',
  },
  ids: { projects: 'projetos', services: 'servicos', journey: 'percurso', contact: 'contacto' },
  nav: {
    label: 'Navegação principal',
    projects: 'Projetos',
    services: 'Serviços',
    journey: 'Percurso',
    contact: 'Contacto',
    cta: 'Falar comigo',
    menu: 'Abrir menu',
    otherLang: { label: 'EN', href: '/en/', hreflang: 'en', name: 'English' },
  },
  hero: {
    eyebrow: 'Inteligência Artificial · Data Science · Cibersegurança',
    titleBefore: 'Construo sistemas de IA que se ',
    titleAccent: 'percebem',
    titleAfter: '.',
    lead: 'Sou engenheiro informático e mestrando em Engenharia e Ciência de Dados na UTAD, focado em IA explicável. Também ajudo empresas a pôr a tecnologia a trabalhar: sites, apps e automações inteligentes.',
    primary: 'Ver projetos',
    secondary: 'Trabalhar comigo',
    cv: 'Descarregar CV',
    photoAlt: 'Fotografia de Rodrigo Garcia Cardoso',
  },
  contact: {
    title: 'Vamos falar?',
    lead: 'Tem um projeto, uma ideia ou uma oportunidade? Escreva-me e respondo, normalmente, em menos de 48 horas.',
    name: 'Nome',
    email: 'Email',
    topic: 'Assunto',
    topics: ['Website', 'App', 'Automação', 'Inteligência Artificial', 'Oportunidade profissional', 'Outro'],
    message: 'Mensagem',
    messageHint: 'Conte-me o que precisa, em poucas linhas.',
    send: 'Enviar mensagem',
    sending: 'A enviar…',
    success: 'Mensagem enviada. Obrigado, respondo em breve.',
    error: 'Não foi possível enviar a mensagem. Tente de novo ou escreva-me diretamente para',
    direct: 'Ou escreva diretamente para',
  },
  footer: { rights: 'Todos os direitos reservados.' },
  projects: {
    title: 'Projetos em destaque',
    lead: 'Trabalhos de mestrado e licenciatura, da IA explicável à automação de processos. Todo o código está no GitHub.',
    code: 'Ver código',
  },
  services: {
    title: 'Serviços',
    lead: 'Para empresas e profissionais que querem pôr a tecnologia a trabalhar. Cada projeto é orçamentado à medida, depois de percebermos juntos o que precisa.',
    items: [
      { icon: 'web', title: 'Websites', text: 'Sites rápidos, bonitos e fáceis de atualizar, pensados para trazer clientes e funcionar bem no telemóvel.', proof: 'Este site é um exemplo do que faço.' },
      { icon: 'app', title: 'Apps', text: 'Aplicações web à medida, com contas de utilizador, reservas, gestão de dados e um design acessível.', proof: 'Acessibilidade avaliada segundo as WCAG (Lighthouse 92).' },
      { icon: 'auto', title: 'Automação de processos', text: 'Robôs que tratam das tarefas repetitivas: faturas, emails, introdução de dados no ERP e leitura de documentos.', proof: '−81% de tempo por tarefa e zero erros.' },
      { icon: 'ai', title: 'Soluções de IA', text: 'Assistentes, classificação automática de documentos e previsões a partir dos dados do seu negócio.', proof: 'A minha especialidade no mestrado.' },
    ],
    offerTitle: 'Conversa inicial gratuita',
    offerText: 'Conte-me como funciona hoje o seu processo. Eu digo-lhe o que pode ser melhorado, sem compromisso.',
    cta: 'Fale comigo sobre o seu projeto',
  },
  journey: {
    title: 'Percurso',
    items: [
      { period: '2026 – presente', title: 'Dissertação em IA explicável', place: 'Mestrado · UTAD', text: 'Avaliação comparativa de técnicas de explicabilidade orientadas ao utilizador, aplicadas à deteção de ameaças em tráfego de rede.' },
      { period: '2025 – presente', title: 'Mestrado em Engenharia e Ciência de Dados', place: 'Universidade de Trás-os-Montes e Alto Douro', text: 'Deep learning, machine learning, business intelligence, sistemas multiagente e algoritmos.' },
      { period: 'Concluída em 2025', title: 'Licenciatura em Engenharia Informática', place: 'Universidade de Trás-os-Montes e Alto Douro', text: 'Desenvolvimento de software, sistemas distribuídos, interação pessoa-computador e automação de processos.' },
    ],
  },
};
