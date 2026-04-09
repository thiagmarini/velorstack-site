// ============================================================
// VelorStack — Translations (PT-BR & EN-US)
// ============================================================

export type Language = "pt" | "en";

export const translations = {
  pt: {
    nav: {
      items: [
        { key: "home",      name: "Início",   url: "#home"     },
        { key: "sobre",     name: "Sobre",    url: "#sobre"    },
        { key: "cases",     name: "Cases",    url: "#cases"    },
        { key: "processo",  name: "Processo", url: "#processo" },
        { key: "contato",   name: "Contato",  url: "#contato"  },
        { key: "faq",       name: "FAQ",      url: "#faq"      },
      ],
      cta: "Fale com um consultor",
    },

    hero: {
      badge: "Desenvolvimento de Estruturas Tecnológicas Premium",
      headline: "Engenharia tech sob medida para empresas que exigem excelência.",
      subtitle:
        "A VelorStack projeta e constrói soluções tech do zero. De sistemas web e aplicações sob medida até automações que eliminam o trabalho repetitivo do seu time. Empresas nos procuram quando precisam que funcione, quando querem escala e pensar grande.",
      ctaPrimary: "Agendar diagnóstico gratuito",
      ctaSecondary: "Ver nossos cases",
      scroll: "Scroll",
      trustBar: "Empresas que já confiam na VelorStack",
    },

    about: {
      label: "Sobre nossa empresa",
      title: "Somos engenheiros de resultado, não apenas de código.",
      p1: "A VelorStack nasceu para resolver um problema recorrente no mercado tech: empresas que entregam código, mas não entregam valor. Antes de escrever uma linha, entendemos seu modelo de negócio, seus gargalos operacionais e onde a tecnologia vai gerar retorno real.",
      p2: "Atuamos em desenvolvimento de software, automações, integrações e consultoria estratégica para empresas que buscam liderança em seus mercados.",
      button: "Fale com nosso time",
      statsTitle: "Números que importam",
      statsSubtitle: "Métricas reais de projetos entregues e resultados concretos.",
      statsLabels: [
        "Projetos entregues",
        "Em valor gerado aos clientes",
        "Taxa de satisfação",
      ],
      terminal: {
        diagnose: [
          { text: "velorstack diagnose", type: "command" as const },
          { text: "Mapeando processos...", type: "output" as const, delay: 300 },
          { text: "Gargalos: 3 found", type: "output" as const },
          { text: "ROI estimado: 4.2x", type: "output" as const },
          { text: "✓ Relatório pronto!", type: "success" as const },
        ],
        deploy: [
          { text: "velorstack deploy --prod", type: "command" as const },
          { text: "Build: 2.3s ✓", type: "output" as const, delay: 200 },
          { text: "Testes: 47/47 ✓", type: "output" as const },
          { text: "CI/CD: passed ✓", type: "output" as const },
          { text: "✓ Online!", type: "success" as const },
        ],
        integrate: [
          { text: "velorstack integrate --systems all", type: "command" as const },
          { text: "→ Conectando CRM...         ✓", type: "output" as const, delay: 150 },
          { text: "→ Sincronizando ERP...      ✓", type: "output" as const },
          { text: "→ Configurando webhooks...  ✓", type: "output" as const },
          { text: "→ Automações ativas: 12     ✓", type: "output" as const },
          { text: "✓ 4 sistemas integrados | uptime 99.9%", type: "success" as const },
        ],
      },
    },

    interactive: {
      leftPhrase: "A tecnologia organiza e cria flows dentro do seu negócio.",
      rightPhrase: "A falta dela gera caos e desorganização,",
      rightPhrase2: "os ganhos ficam na mesa.",
      caption: "Ordem e Caos — A tecnologia nas empresas",
    },

    process: {
      label: "Metodologia",
      title: "Processo transparente e previsível.",
      description:
        "Do primeiro contato à entrega final, você acompanha cada etapa. Sem surpresas, sem \u201cestá quase pronto\u201d por meses.",
      cta: "Agendar conversa",
      steps: [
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
      ],
    },

    cases: {
      title: "Nossos Principais Cases",
      viewCase: "Ver case completo",
      viewCaseArrow: "Ver case completo →",
      testimonialsLabel: "Depoimentos",
      testimonialsTitle: "O que nossos clientes dizem",
      cases: [
        {
          id: 1,
          title: "Dashboard CRM",
          subtitle: "Gestão de Relacionamento Inteligente",
          description:
            "Desenvolvemos dashboards CRM completos com visão 360° do cliente, pipeline de vendas em tempo real, métricas de conversão e integrações com canais de comunicação. Tudo em uma interface intuitiva que acelera decisões comerciais.",
          tags: ["CRM", "Dashboard", "Integrações"],
        },
        {
          id: 2,
          title: "Desenvolvimento de Software e SaaS",
          subtitle: "Produtos Digitais Escaláveis",
          description:
            "Projetamos e construímos plataformas SaaS e Micro-SaaS do zero, desde a arquitetura multi-tenant até o sistema de billing e onboarding. Soluções prontas para escalar com segurança, performance e experiência de usuário premium.",
          tags: ["SaaS", "Arquitetura", "Produto"],
        },
        {
          id: 3,
          title: "Automações Internas",
          subtitle: "Eficiência Operacional Automatizada",
          description:
            "Eliminamos tarefas repetitivas e processos manuais com automações inteligentes: integração entre sistemas, fluxos de aprovação, geração de relatórios automáticos e orquestração de dados. Seu time foca no que importa, a tecnologia faz o resto.",
          tags: ["Automação", "Processos", "APIs"],
        },
        {
          id: 4,
          title: "Agentes de IA",
          subtitle: "Inteligência Artificial Aplicada",
          description:
            "Criamos agentes de IA personalizados que executam tarefas complexas de forma autônoma: atendimento inteligente, análise de dados, geração de conteúdo e tomada de decisão assistida. IA que trabalha pelo seu negócio 24/7.",
          tags: ["IA", "Agentes", "NLP"],
        },
        {
          id: 5,
          title: "Páginas Empresariais e Comerciais",
          subtitle: "Presença Digital de Alto Impacto",
          description:
            "Desenvolvemos landing pages, sites institucionais e páginas comerciais de alta conversão, com design premium, performance otimizada, SEO técnico e animações que transmitem autoridade e profissionalismo para sua marca.",
          tags: ["Landing Page", "Web Design", "SEO"],
        },
      ],
      testimonials: [
        {
          id: 1,
          quote: "A VelorStack não entregou apenas software. Entregou uma solução que realmente funciona no dia a dia da nossa equipe. Resultado real, sem enrolação.",
          author: "Carlos Mendes", role: "CEO", company: "LogiTech Solutions",
        },
        {
          id: 2,
          quote: "Em 6 semanas tínhamos um MVP funcional que nossos clientes amaram. A qualidade do código e a atenção ao detalhe foram impressionantes.",
          author: "Ana Paula Rodrigues", role: "Fundadora", company: "FinControl",
        },
        {
          id: 3,
          quote: "A transparência no processo é o diferencial. Acompanhamos cada sprint em tempo real. Nunca ficamos sem saber o que estava acontecendo.",
          author: "Ricardo Ferreira", role: "CTO", company: "Startup Hub",
        },
        {
          id: 4,
          quote: "Nossa taxa de conversão subiu 40% após a nova arquitetura. O investimento se pagou em menos de 3 meses.",
          author: "Juliana Castro", role: "Head de Produto", company: "ShopMax",
        },
        {
          id: 5,
          quote: "O time da VelorStack entende de negócio, não só de código. Isso faz toda a diferença quando você precisa escalar.",
          author: "Marcos Oliveira", role: "Diretor de Operações", company: "OpsFlow",
        },
        {
          id: 6,
          quote: "Assinamos o NDA e em 48h já tínhamos uma proposta técnica detalhada. Seriedade e profissionalismo do início ao fim.",
          author: "Fernanda Lima", role: "COO", company: "TechBrasil",
        },
        {
          id: 7,
          quote: "A integração com WhatsApp + IA transformou nosso atendimento. Clientes satisfeitos, equipe aliviada.",
          author: "Bruno Santos", role: "Fundador", company: "AgendaFácil",
        },
      ],
    },

    contact: {
      label: "Fale com a gente",
      title: "Pronto para ver tecnologia funcionando de verdade?",
      subtitle:
        "Sem compromisso. Em até 24h, nossa equipe analisa seu projeto e retorna com um diagnóstico honesto sobre o que podemos fazer por você.",
      trust: ["Resposta em até 24h", "100% Confidencial", "Diagnóstico sem compromisso"],
      form: {
        nameLabel: "Nome",
        namePlaceholder: "Seu nome completo",
        whatsappLabel: "WhatsApp",
        whatsappPlaceholder: "(00) 00000-0000",
        companyLabel: "Empresa ou Projeto",
        companyPlaceholder: "Nome da sua empresa ou projeto",
        serviceLabel: "O que você precisa?",
        servicePlaceholder: "Selecione um serviço",
        budgetLabel: "Qual a sua faixa de faturamento?",
        submitBtn: "Agendar minha Avaliação",
        sending: "Enviando...",
        errorBudget: "Selecione uma faixa de faturamento.",
        errorSubmit: "Não foi possível enviar. Tente novamente.",
        services: [
          "Desenvolvimento de Software",
          "Automação e Integrações",
          "Página Comercial ou Empresarial",
          "CRM Próprio",
          "Pedido Personalizado",
        ],
        budgets: [
          { label: "< R$10k",    value: "<10k"     },
          { label: "R$10k–30k", value: "10k-30k"  },
          { label: "R$30k–60k", value: "30k-60k"  },
          { label: "R$60k–100k",value: "60k-100k" },
          { label: "R$100k+",   value: "100k+"    },
        ],
      },
      success: {
        title: "Mensagem enviada!",
        message: "Recebemos sua mensagem. Entraremos em contato em até 24h com um diagnóstico personalizado.",
        badge: "Resposta em até 24h",
      },
    },

    faq: {
      label: "Perguntas Frequentes",
      title: "Tudo que você precisa saber",
      description: "Respondemos as dúvidas mais comuns sobre nosso processo, tecnologia e como trabalhamos juntos.",
      stillQuestions: "Ainda tem dúvidas?",
      ctaLink: "Fale diretamente com a gente",
      items: [
        { question: "Quanto tempo leva para desenvolver um projeto?", answer: "Depende da complexidade. Um MVP pode ser entregue em 4–8 semanas. Projetos maiores seguem ciclos de sprint semanais com entregas parciais, para você ter visibilidade total desde o início." },
        { question: "Vocês trabalham com qual tecnologia?", answer: "Somos agnósticos à tecnologia. Escolhemos a stack ideal para cada projeto: React, Next.js, Node.js, Python, React Native, entre outras, sempre priorizando performance, escalabilidade e custo de manutenção." },
        { question: "Como funciona o processo de pagamento?", answer: "Trabalhamos com modelos de projeto fechado (escopo + valor definido) ou retainer mensal, dependendo da necessidade. Tudo é definido e documentado antes do início." },
        { question: "Meu projeto é confidencial. Como vocês lidam com isso?", answer: "Assinamos NDA antes de qualquer conversa técnica. Toda a comunicação é tratada com sigilo total. Sua ideia, seus dados e sua estratégia ficam protegidos." },
        { question: "Posso acompanhar o desenvolvimento em tempo real?", answer: "Sim. Você tem acesso ao projeto no GitHub, board de tarefas e reuniões semanais de sprint review. Transparência total é parte do nosso método." },
        { question: "Vocês entregam o código-fonte?", answer: "Sempre. O código é seu. Entregamos tudo documentado, com repositório organizado e transferência de conhecimento para seu time." },
        { question: "O que acontece após o lançamento?", answer: "Oferecemos suporte técnico pós-lançamento e planos de manutenção. Você não fica sozinho após o go-live." },
        { question: "Como começo?", answer: "Simples: agende uma conversa gratuita pelo formulário acima. Em até 24h, nosso time entra em contato para entender seu projeto sem compromisso." },
      ],
    },

    footer: {
      tagline: "Tecnologia que gera resultado. Não promessas.",
      exploreLabel: "Explore",
      contactLabel: "Contato",
      available: "Disponível agora",
      copyright: "© 2026 VelorStack. Todos os direitos reservados.",
      madeWith: "Feito com excelência.",
      navLinks: [
        { label: "Início",    href: "#home"     },
        { label: "Sobre Nós", href: "#sobre"    },
        { label: "Cases",     href: "#cases"    },
        { label: "Processo",  href: "#processo" },
        { label: "Contato",   href: "#contato"  },
        { label: "FAQ",       href: "#faq"      },
      ],
    },

    spline: {
      title: "Soluções que impressionam,",
      subtitle: "resultados que transformam.",
    },
  },

  // ============================================================
  // ENGLISH
  // ============================================================
  en: {
    nav: {
      items: [
        { key: "home",      name: "Home",    url: "#home"     },
        { key: "sobre",     name: "About",   url: "#sobre"    },
        { key: "cases",     name: "Cases",   url: "#cases"    },
        { key: "processo",  name: "Process", url: "#processo" },
        { key: "contato",   name: "Contact", url: "#contato"  },
        { key: "faq",       name: "FAQ",     url: "#faq"      },
      ],
      cta: "Talk to a consultant",
    },

    hero: {
      badge: "Premium Technology Architecture Development",
      headline: "Custom tech engineering for companies that demand excellence.",
      subtitle:
        "VelorStack designs and builds tech solutions from scratch. From web systems and custom applications to automations that eliminate repetitive work for your team. Companies come to us when they need it to work, when they want to scale and think big.",
      ctaPrimary: "Schedule free diagnosis",
      ctaSecondary: "See our cases",
      scroll: "Scroll",
      trustBar: "Companies that already trust VelorStack",
    },

    about: {
      label: "About our company",
      title: "We are engineers of results, not just code.",
      p1: "VelorStack was born to solve a recurring problem in the tech market: companies that deliver code, but don't deliver value. Before writing a single line, we understand your business model, your operational bottlenecks and where technology will generate real returns.",
      p2: "We work in software development, automations, integrations and strategic consulting for companies seeking leadership in their markets.",
      button: "Talk to our team",
      statsTitle: "Numbers that matter",
      statsSubtitle: "Real metrics from delivered projects and concrete results.",
      statsLabels: [
        "Projects delivered",
        "In value generated for clients",
        "Satisfaction rate",
      ],
      terminal: {
        diagnose: [
          { text: "velorstack diagnose", type: "command" as const },
          { text: "Mapping processes...", type: "output" as const, delay: 300 },
          { text: "Bottlenecks: 3 found", type: "output" as const },
          { text: "Estimated ROI: 4.2x", type: "output" as const },
          { text: "✓ Report ready!", type: "success" as const },
        ],
        deploy: [
          { text: "velorstack deploy --prod", type: "command" as const },
          { text: "Build: 2.3s ✓", type: "output" as const, delay: 200 },
          { text: "Tests: 47/47 ✓", type: "output" as const },
          { text: "CI/CD: passed ✓", type: "output" as const },
          { text: "✓ Online!", type: "success" as const },
        ],
        integrate: [
          { text: "velorstack integrate --systems all", type: "command" as const },
          { text: "→ Connecting CRM...         ✓", type: "output" as const, delay: 150 },
          { text: "→ Syncing ERP...            ✓", type: "output" as const },
          { text: "→ Configuring webhooks...   ✓", type: "output" as const },
          { text: "→ Active automations: 12    ✓", type: "output" as const },
          { text: "✓ 4 systems integrated | uptime 99.9%", type: "success" as const },
        ],
      },
    },

    interactive: {
      leftPhrase: "Technology organizes and creates flows within your business.",
      rightPhrase: "The lack of it creates chaos and disorganization,",
      rightPhrase2: "profits are left on the table.",
      caption: "Order and Chaos — Technology in businesses",
    },

    process: {
      label: "Methodology",
      title: "Transparent and predictable process.",
      description:
        "From the first contact to the final delivery, you follow every step. No surprises, no \u201calmost ready\u201d for months.",
      cta: "Schedule a conversation",
      steps: [
        {
          number: "01",
          title: "Business Diagnosis",
          body: "We understand your objectives, map processes and identify where technology will unlock real growth. No assumptions, just data and honest conversation.",
        },
        {
          number: "02",
          title: "Custom Architecture",
          body: "We select the ideal tech stack, design the complete solution and plan weekly deliveries with clear milestones. You approve before we start.",
        },
        {
          number: "03",
          title: "Development with Full Visibility",
          body: "You follow every sprint in real time: GitHub access, task board and weekly meetings. No vague promises. No 'it'll be done next week' for months.",
        },
        {
          number: "04",
          title: "Launch + Dedicated Support",
          body: "Assisted launch, team training and continuous technical support to ensure the product works in the real world. You are not alone after go-live.",
        },
      ],
    },

    cases: {
      title: "Our Main Cases",
      viewCase: "View full case",
      viewCaseArrow: "View full case →",
      testimonialsLabel: "Testimonials",
      testimonialsTitle: "What our clients say",
      cases: [
        {
          id: 1,
          title: "CRM Dashboard",
          subtitle: "Intelligent Relationship Management",
          description:
            "We develop complete CRM dashboards with 360° customer view, real-time sales pipeline, conversion metrics and communication channel integrations. All in an intuitive interface that speeds up commercial decisions.",
          tags: ["CRM", "Dashboard", "Integrations"],
        },
        {
          id: 2,
          title: "Software & SaaS Development",
          subtitle: "Scalable Digital Products",
          description:
            "We design and build SaaS and Micro-SaaS platforms from scratch, from multi-tenant architecture to billing and onboarding systems. Solutions ready to scale with security, performance and premium user experience.",
          tags: ["SaaS", "Architecture", "Product"],
        },
        {
          id: 3,
          title: "Internal Automations",
          subtitle: "Automated Operational Efficiency",
          description:
            "We eliminate repetitive tasks and manual processes with intelligent automations: system integrations, approval flows, automatic report generation and data orchestration. Your team focuses on what matters, technology does the rest.",
          tags: ["Automation", "Processes", "APIs"],
        },
        {
          id: 4,
          title: "AI Agents",
          subtitle: "Applied Artificial Intelligence",
          description:
            "We create custom AI agents that execute complex tasks autonomously: intelligent support, data analysis, content generation and assisted decision-making. AI that works for your business 24/7.",
          tags: ["AI", "Agents", "NLP"],
        },
        {
          id: 5,
          title: "Business & Commercial Pages",
          subtitle: "High-Impact Digital Presence",
          description:
            "We develop landing pages, institutional sites and high-conversion commercial pages, with premium design, optimized performance, technical SEO and animations that convey authority and professionalism for your brand.",
          tags: ["Landing Page", "Web Design", "SEO"],
        },
      ],
      testimonials: [
        {
          id: 1,
          quote: "VelorStack didn't just deliver software. They delivered a solution that actually works in our team's day-to-day. Real results, no fluff.",
          author: "Carlos Mendes", role: "CEO", company: "LogiTech Solutions",
        },
        {
          id: 2,
          quote: "In 6 weeks we had a functional MVP that our clients loved. The code quality and attention to detail were impressive.",
          author: "Ana Paula Rodrigues", role: "Founder", company: "FinControl",
        },
        {
          id: 3,
          quote: "The transparency in the process is the differentiator. We followed every sprint in real time. We were never left wondering what was happening.",
          author: "Ricardo Ferreira", role: "CTO", company: "Startup Hub",
        },
        {
          id: 4,
          quote: "Our conversion rate went up 40% after the new architecture. The investment paid for itself in less than 3 months.",
          author: "Juliana Castro", role: "Head of Product", company: "ShopMax",
        },
        {
          id: 5,
          quote: "The VelorStack team understands business, not just code. That makes all the difference when you need to scale.",
          author: "Marcos Oliveira", role: "Director of Operations", company: "OpsFlow",
        },
        {
          id: 6,
          quote: "We signed the NDA and within 48h we already had a detailed technical proposal. Seriousness and professionalism from start to finish.",
          author: "Fernanda Lima", role: "COO", company: "TechBrasil",
        },
        {
          id: 7,
          quote: "The WhatsApp + AI integration transformed our customer service. Satisfied clients, relieved team.",
          author: "Bruno Santos", role: "Founder", company: "AgendaFácil",
        },
      ],
    },

    contact: {
      label: "Talk to us",
      title: "Ready to see technology really working?",
      subtitle:
        "No commitment. Within 24h, our team analyzes your project and returns with an honest diagnosis of what we can do for you.",
      trust: ["Response within 24h", "100% Confidential", "Diagnosis with no commitment"],
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your full name",
        whatsappLabel: "WhatsApp",
        whatsappPlaceholder: "(000) 000-0000",
        companyLabel: "Company or Project",
        companyPlaceholder: "Your company or project name",
        serviceLabel: "What do you need?",
        servicePlaceholder: "Select a service",
        budgetLabel: "What is your revenue range?",
        submitBtn: "Schedule my Assessment",
        sending: "Sending...",
        errorBudget: "Please select a revenue range.",
        errorSubmit: "Could not send. Please try again.",
        services: [
          "Software Development",
          "Automation and Integrations",
          "Commercial or Business Page",
          "Custom CRM",
          "Custom Request",
        ],
        budgets: [
          { label: "< $10k",     value: "<10k"     },
          { label: "$10k–30k",   value: "10k-30k"  },
          { label: "$30k–60k",   value: "30k-60k"  },
          { label: "$60k–100k",  value: "60k-100k" },
          { label: "$100k+",     value: "100k+"    },
        ],
      },
      success: {
        title: "Message sent!",
        message: "We received your message. We will contact you within 24h with a personalized diagnosis.",
        badge: "Response within 24h",
      },
    },

    faq: {
      label: "Frequently Asked Questions",
      title: "Everything you need to know",
      description: "We answer the most common questions about our process, technology and how we work together.",
      stillQuestions: "Still have questions?",
      ctaLink: "Talk directly with us",
      items: [
        { question: "How long does it take to develop a project?", answer: "It depends on the complexity. An MVP can be delivered in 4–8 weeks. Larger projects follow weekly sprint cycles with partial deliveries, so you have full visibility from the start." },
        { question: "What technology do you work with?", answer: "We are technology-agnostic. We choose the ideal stack for each project: React, Next.js, Node.js, Python, React Native, among others, always prioritizing performance, scalability and maintenance cost." },
        { question: "How does the payment process work?", answer: "We work with fixed-scope project models (defined scope + value) or monthly retainer, depending on the need. Everything is defined and documented before the start." },
        { question: "My project is confidential. How do you handle that?", answer: "We sign an NDA before any technical conversation. All communication is handled with total confidentiality. Your idea, your data and your strategy are protected." },
        { question: "Can I follow the development in real time?", answer: "Yes. You have access to the project on GitHub, task board and weekly sprint review meetings. Total transparency is part of our method." },
        { question: "Do you deliver the source code?", answer: "Always. The code is yours. We deliver everything documented, with an organized repository and knowledge transfer to your team." },
        { question: "What happens after launch?", answer: "We offer post-launch technical support and maintenance plans. You are not alone after go-live." },
        { question: "How do I get started?", answer: "Simple: schedule a free conversation through the form above. Within 24h, our team gets in touch to understand your project with no commitment." },
      ],
    },

    footer: {
      tagline: "Technology that delivers results. Not promises.",
      exploreLabel: "Explore",
      contactLabel: "Contact",
      available: "Available now",
      copyright: "© 2026 VelorStack. All rights reserved.",
      madeWith: "Made with excellence.",
      navLinks: [
        { label: "Home",    href: "#home"     },
        { label: "About",   href: "#sobre"    },
        { label: "Cases",   href: "#cases"    },
        { label: "Process", href: "#processo" },
        { label: "Contact", href: "#contato"  },
        { label: "FAQ",     href: "#faq"      },
      ],
    },

    spline: {
      title: "Solutions that impress,",
      subtitle: "results that transform.",
    },
  },
} as const;
