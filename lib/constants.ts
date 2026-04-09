// ============================================================
// VelorStack — Site Data & Constants
// ============================================================

// Shared typed easing curve for Framer Motion (cubic-bezier)
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const NAV_ITEMS = [
  { name: "Início",   url: "#home"     },
  { name: "Sobre",    url: "#sobre"    },
  { name: "Cases",    url: "#cases"    },
  { name: "Processo", url: "#processo" },
  { name: "Contato",  url: "#contato"  },
  { name: "FAQ",      url: "#faq"      },
] as const;

export interface CaseItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  gradient: string; // placeholder color for case thumbnail
}

export interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  company: string;
  role: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  body: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
  decimals: number;
}

// ============================================================
// CASES
// ============================================================
export const CASES: CaseItem[] = [
  {
    id: 1,
    title: "Dashboard CRM",
    subtitle: "Gestão de Relacionamento Inteligente",
    description:
      "Desenvolvemos dashboards CRM completos com visão 360° do cliente, pipeline de vendas em tempo real, métricas de conversão e integrações com canais de comunicação. Tudo em uma interface intuitiva que acelera decisões comerciais.",
    tags: ["CRM", "Dashboard", "Integrações"],
    gradient: "from-emerald-900/40 to-neutral-3",
  },
  {
    id: 2,
    title: "Desenvolvimento de Software e SaaS",
    subtitle: "Produtos Digitais Escaláveis",
    description:
      "Projetamos e construímos plataformas SaaS e Micro-SaaS do zero, desde a arquitetura multi-tenant até o sistema de billing e onboarding. Soluções prontas para escalar com segurança, performance e experiência de usuário premium.",
    tags: ["SaaS", "Arquitetura", "Produto"],
    gradient: "from-blue-900/30 to-neutral-3",
  },
  {
    id: 3,
    title: "Automações Internas",
    subtitle: "Eficiência Operacional Automatizada",
    description:
      "Eliminamos tarefas repetitivas e processos manuais com automações inteligentes: integração entre sistemas, fluxos de aprovação, geração de relatórios automáticos e orquestração de dados. Seu time foca no que importa, a tecnologia faz o resto.",
    tags: ["Automação", "Processos", "APIs"],
    gradient: "from-violet-900/30 to-neutral-3",
  },
  {
    id: 4,
    title: "Agentes de IA",
    subtitle: "Inteligência Artificial Aplicada",
    description:
      "Criamos agentes de IA personalizados que executam tarefas complexas de forma autônoma: atendimento inteligente, análise de dados, geração de conteúdo e tomada de decisão assistida. IA que trabalha pelo seu negócio 24/7.",
    tags: ["IA", "Agentes", "NLP"],
    gradient: "from-purple-900/30 to-neutral-3",
  },
  {
    id: 5,
    title: "Páginas Empresariais e Comerciais",
    subtitle: "Presença Digital de Alto Impacto",
    description:
      "Desenvolvemos landing pages, sites institucionais e páginas comerciais de alta conversão, com design premium, performance otimizada, SEO técnico e animações que transmitem autoridade e profissionalismo para sua marca.",
    tags: ["Landing Page", "Web Design", "SEO"],
    gradient: "from-cyan-900/30 to-neutral-3",
  },
];

// ============================================================
// TESTIMONIALS
// ============================================================
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    quote:
      "A VelorStack não entregou apenas software. Entregou uma solução que realmente funciona no dia a dia da nossa equipe. Resultado real, sem enrolação.",
    author: "Carlos Mendes",
    role: "CEO",
    company: "LogiTech Solutions",
  },
  {
    id: 2,
    quote:
      "Em 6 semanas tínhamos um MVP funcional que nossos clientes amaram. A qualidade do código e a atenção ao detalhe foram impressionantes.",
    author: "Ana Paula Rodrigues",
    role: "Fundadora",
    company: "FinControl",
  },
  {
    id: 3,
    quote:
      "A transparência no processo é o diferencial. Acompanhamos cada sprint em tempo real. Nunca ficamos sem saber o que estava acontecendo.",
    author: "Ricardo Ferreira",
    role: "CTO",
    company: "Startup Hub",
  },
  {
    id: 4,
    quote:
      "Nossa taxa de conversão subiu 40% após a nova arquitetura. O investimento se pagou em menos de 3 meses.",
    author: "Juliana Castro",
    role: "Head de Produto",
    company: "ShopMax",
  },
  {
    id: 5,
    quote:
      "O time da VelorStack entende de negócio, não só de código. Isso faz toda a diferença quando você precisa escalar.",
    author: "Marcos Oliveira",
    role: "Diretor de Operações",
    company: "OpsFlow",
  },
  {
    id: 6,
    quote:
      "Assinamos o NDA e em 48h já tínhamos uma proposta técnica detalhada. Seriedade e profissionalismo do início ao fim.",
    author: "Fernanda Lima",
    role: "COO",
    company: "TechBrasil",
  },
  {
    id: 7,
    quote:
      "A integração com WhatsApp + IA transformou nosso atendimento. Clientes satisfeitos, equipe aliviada.",
    author: "Bruno Santos",
    role: "Fundador",
    company: "AgendaFácil",
  },
];

// ============================================================
// PROCESS STEPS
// ============================================================
export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Diagnóstico do seu Negócio",
    body: "Entendemos seus objetivos, mapeamos processos e identificamos onde a tecnologia vai destravar crescimento real. Sem suposições, só dados e conversa franca.",
  },
  {
    number: "02",
    title: "Arquitetura sob Medida",
    body: "Selecionamos a stack tecnológica ideal, desenhamos a solução completa e planejamos entregas semanais com marcos claros. Você aprova antes de começarmos.",
  },
  {
    number: "03",
    title: "Desenvolvimento com Visibilidade Total",
    body: "Você acompanha cada sprint em tempo real: acesso ao GitHub, board de tarefas e reuniões semanais. Sem promessas vagas. Sem 'fica pronto na semana que vem' por meses.",
  },
  {
    number: "04",
    title: "Lançamento + Suporte Dedicado",
    body: "Lançamento assistido, treinamento do time e suporte técnico contínuo para garantir que o produto funciona no mundo real. Você não fica sozinho após o go-live.",
  },
];

// ============================================================
// STATS
// ============================================================
export const STATS: StatItem[] = [
  { value: 20,  suffix: "+", prefix: "",  label: "Projetos entregues",          decimals: 0 },
  { value: 1,   suffix: "M+",prefix: "R$",label: "Em valor gerado aos clientes", decimals: 0 },
  { value: 100, suffix: "%", prefix: "",  label: "Taxa de satisfação",           decimals: 0 },
];

// ============================================================
// FAQ
// ============================================================
export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Quanto tempo leva para desenvolver um projeto?",
    answer:
      "Depende da complexidade. Um MVP pode ser entregue em 4–8 semanas. Projetos maiores seguem ciclos de sprint semanais com entregas parciais, para você ter visibilidade total desde o início.",
  },
  {
    question: "Vocês trabalham com qual tecnologia?",
    answer:
      "Somos agnósticos à tecnologia. Escolhemos a stack ideal para cada projeto: React, Next.js, Node.js, Python, React Native, entre outras, sempre priorizando performance, escalabilidade e custo de manutenção.",
  },
  {
    question: "Como funciona o processo de pagamento?",
    answer:
      "Trabalhamos com modelos de projeto fechado (escopo + valor definido) ou retainer mensal, dependendo da necessidade. Tudo é definido e documentado antes do início.",
  },
  {
    question: "Meu projeto é confidencial. Como vocês lidam com isso?",
    answer:
      "Assinamos NDA antes de qualquer conversa técnica. Toda a comunicação é tratada com sigilo total. Sua ideia, seus dados e sua estratégia ficam protegidos.",
  },
  {
    question: "Posso acompanhar o desenvolvimento em tempo real?",
    answer:
      "Sim. Você tem acesso ao projeto no GitHub, board de tarefas e reuniões semanais de sprint review. Transparência total é parte do nosso método.",
  },
  {
    question: "Vocês entregam o código-fonte?",
    answer:
      "Sempre. O código é seu. Entregamos tudo documentado, com repositório organizado e transferência de conhecimento para seu time.",
  },
  {
    question: "O que acontece após o lançamento?",
    answer:
      "Oferecemos suporte técnico pós-lançamento e planos de manutenção. Você não fica sozinho após o go-live.",
  },
  {
    question: "Como começo?",
    answer:
      "Simples: agende uma conversa gratuita pelo formulário acima. Em até 24h, nosso time entra em contato para entender seu projeto sem compromisso.",
  },
];

// ============================================================
// CLIENT LOGO PLACEHOLDERS
// ============================================================
export const CLIENT_LOGOS = [
  "LogiTech Solutions",
  "FinControl",
  "Startup Hub",
  "ShopMax",
  "OpsFlow",
  "TechBrasil",
  "AgendaFácil",
  "CloudBR",
  "FocaAI",
];
