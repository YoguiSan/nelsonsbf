export interface PortfolioLink {
  href: string;
  label: string;
}

export interface PortfolioCase {
  id: string;
  client: string;
  title: string;
  challenge: string;
  role: string;
  delivered: string;
  stack: string[];
}

export interface ExperienceBlock {
  heading: string;
  bullets: string[];
}

export interface ExperienceEntry {
  company: string;
  meta: string;
  summary?: string;
  blocks?: ExperienceBlock[];
}

export interface CapabilityGroup {
  title: string;
  description: string;
  relatedWork?: PortfolioLink[];
}

export interface PortfolioCopy {
  language: {
    navLabel: string;
    current: string;
    target: string;
    targetLang: string;
    href: string;
  };
  hero: {
    eyebrow: string;
    role: string;
    focus: string;
    positioning: string;
    details: string;
    availability: string;
    photoPlaceholder: string;
    professionalLinks: string;
    downloadEn: string;
    downloadPt: string;
    contact: string;
  };
  navigation: {
    label: string;
    links: PortfolioLink[];
  };
  selectedWork: {
    eyebrow: string;
    heading: string;
    challenge: string;
    role: string;
    delivered: string;
    stack: string;
  };
  cases: PortfolioCase[];
  personalProject: {
    eyebrow: string;
    title: string;
    description: string;
    tools: string;
    stack: string[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    entries: ExperienceEntry[];
    earlierLabel: string;
    earlier: string;
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    relatedWorkLabel: string;
    groups: CapabilityGroup[];
  };
  about: {
    eyebrow: string;
    heading: string;
    description: string;
    education: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
  };
  footer: string;
}

export const englishCopy: PortfolioCopy = {
  language: {
    navLabel: "Language",
    current: "EN",
    target: "PT",
    targetLang: "pt-BR",
    href: "/pt/",
  },
  hero: {
    eyebrow: "Portfolio",
    role: "Senior Full-Stack Developer",
    focus: "(frontend focus)",
    positioning:
      "Frontend-focused full-stack engineering for complex products and third-party platforms.",
    details: "São Paulo, Brazil · UTC-3 · English fluent · Spanish professional",
    availability:
      "Open to international remote roles — contractor or full-time",
    photoPlaceholder: "Professional photo to be provided",
    professionalLinks: "Professional links",
    downloadEn: "Download CV (EN)",
    downloadPt: "CV (PT)",
    contact: "Contact",
  },
  navigation: {
    label: "Main navigation",
    links: [
      { href: "#selected-work", label: "Selected work" },
      { href: "#experience", label: "Experience" },
      { href: "#capabilities", label: "Capabilities" },
      { href: "#about", label: "About" },
      { href: "#contact", label: "Contact" },
    ],
  },
  selectedWork: {
    eyebrow: "Selected work",
    heading: "Selected work",
    challenge: "Challenge",
    role: "My role",
    delivered: "Delivered",
    stack: "Stack",
  },
  cases: [
    {
      id: "case-ibm",
      client: "Decision · Client: IBM",
      title: "IBM TechXchange & IBM Community",
      challenge:
        "Duplicated UI and third-party platform constraints, with some data sources unavailable through APIs.",
      role: "Full-Stack Developer.",
      delivered:
        "Built 20+ pages and web components; refactored duplicated UI into reusable components; independently built a Node.js service to retrieve and format Airtable data; implemented scraping and multi-parameter search and filtering; and resolved Higher Logic UI issues without platform source access.",
      stack: [
        "Node.js",
        "Airtable",
        "WordPress",
        "Higher Logic",
        "Web Components",
        "Web scraping",
      ],
    },
    {
      id: "case-brasilseg",
      client: "Nova Tendência · Client: Brasilseg",
      title: "Reusable component library & starter",
      challenge:
        "Duplicated code, inconsistent dependencies and divergent UI behavior across teams.",
      role: "Mid-Level Front-End Developer.",
      delivered:
        "Built a reusable React component library and starter adopted by other teams; also delivered insurance production screens and Java/Spring REST APIs for user and policy data.",
      stack: ["React", "Redux", "Java", "Spring", "REST APIs"],
    },
    {
      id: "case-object-edge",
      client: "Object Edge · Zenni Optical",
      title: "Headless storefront & commercetools transition",
      challenge:
        "Storefront work during the Oracle-to-commercetools transition, including data-format inconsistencies, plus a headless commerce proof of concept for sales.",
      role: "Full-Stack Developer.",
      delivered:
        "Implemented storefront features and data fixes, and co-developed the headless commerce proof of concept.",
      stack: ["Oracle", "commercetools", "Frontastic Studio", "Contentful"],
    },
    {
      id: "case-metlife",
      client: "TCS · Client: MetLife",
      title: "Partner portal & dental quote summary",
      challenge:
        "Partner portal API work and a new dental-insurance quote-summary flow.",
      role: "Full-Stack Developer.",
      delivered:
        "Built Groovy endpoints, including proposal PDF downloads; fixed a server error in a user-update workflow; and developed a React quote-summary screen integrated with backend data. The screen reached QA before handoff.",
      stack: [
        "Groovy",
        "React",
        "Remix",
        "TypeScript",
        "Material UI",
        "Azure",
      ],
    },
  ],
  personalProject: {
    eyebrow: "Personal project",
    title: "LLM chatbot with cross-validation",
    description:
      "Built a chatbot using the Gemini and Grok APIs, with a defined prompt scope and cross-validation between model responses.",
    tools: "Tools",
    stack: ["Gemini API", "Grok API"],
  },
  experience: {
    eyebrow: "Experience",
    heading: "Professional experience",
    entries: [
      {
        company: "Tata Consultancy Services",
        meta: "Web Developer (Full-Stack) · Nov 2025–Present",
        blocks: [
          {
            heading: "Employee benefits provider · Nov 2026–Present",
            bullets: [
              "Adapt Node.js SQL queries for a MySQL-to-SQL Server migration.",
              "Run queries against both databases and compare results to validate equivalent behavior.",
              "Run application services locally with Docker for migration development and testing.",
            ],
          },
          {
            heading: "MetLife · Nov 2025–May 2026",
            bullets: [
              "Developed Groovy endpoints for the Partner Web Portal, including insurance-proposal PDF downloads, and resolved a server error affecting a user-data update workflow.",
              "Built a dental-insurance quote-summary screen with React, Remix, TypeScript and Material UI, integrating backend data; the feature reached QA before assignment handoff.",
              "Contributed unit tests, bug fixes and Azure deployments across development, QA and production through shared approval workflows.",
            ],
          },
        ],
      },
      {
        company: "Decision",
        meta: "Full-Stack Developer · May 2023–Aug 2025 · Client: IBM",
        summary:
          "Delivered IBM Community and TechXchange pages and web components, reusable UI, and Node.js/Airtable integrations.",
      },
      {
        company: "Object Edge",
        meta: "Full-Stack Developer · Jul 2022–Jan 2023",
        summary:
          "Worked on the Zenni Optical storefront transition and a headless commerce proof of concept.",
      },
      {
        company: "Editora Globo",
        meta: "Front-End Developer · Apr 2022–Jul 2022",
        summary:
          "Integrated Nasdaq stock quotes into Valor Econômico and built a Backstage newsletter interface using JavaScript and Jinja templates; introduced React and Jest on selected projects.",
      },
      {
        company: "Stefanini Brasil",
        meta: "Full-Stack Developer · May 2021–Apr 2022 · Client: IBM",
        summary:
          "Maintained public IBM.com properties and developed a React/Node.js logo-permission tool that did not reach release.",
      },
      {
        company: "Nova Tendência Informática",
        meta: "Mid-Level Front-End Developer · Apr 2019–May 2021 · Client: Brasilseg",
        summary:
          "Delivered insurance production screens, a reusable component library and starter adopted by other teams, and Java/Spring REST APIs.",
      },
    ],
    earlierLabel: "Earlier experience:",
    earlier:
      "TV Cultura — IT Support Assistant, Jul 2014–Apr 2019; Wizard — English Teacher, Feb–Jul 2014; Rede Globo — R&D Intern, Apr–Dec 2013.",
  },
  capabilities: {
    eyebrow: "Capabilities",
    heading: "Areas of practice",
    relatedWorkLabel: "Related work",
    groups: [
      {
        title: "Frontend",
        description:
          "React, TypeScript, JavaScript, Next.js, Remix, Web Components, HTML, CSS, Sass, LESS, Material UI, IBM Carbon, Storybook, Styled Components, Tailwind CSS and Bootstrap.",
        relatedWork: [
          { href: "#case-brasilseg", label: "Brasilseg" },
          { href: "#case-metlife", label: "MetLife" },
          { href: "#case-ibm", label: "IBM" },
        ],
      },
      {
        title: "Backend & data",
        description:
          "Node.js, Python (Flask professional; Django and FastAPI personal), Java/Spring, Groovy, REST APIs, GraphQL, MySQL, SQL Server, MongoDB and Redis (basic setup and CRUD via Node.js), Airtable and web scraping.",
        relatedWork: [
          { href: "#case-ibm", label: "IBM" },
          { href: "#case-brasilseg", label: "Brasilseg" },
          { href: "#experience", label: "current TCS assignment" },
        ],
      },
      {
        title: "Cloud & delivery",
        description:
          "Azure deployments; professional use of Google Cloud Platform and IBM Cloud/Bluemix; Docker, Docker Compose and Podman; professional CI/CD configuration with CircleCI, Travis CI and Jenkins; Sonar, Jest and JUnit.",
        relatedWork: [
          { href: "#case-metlife", label: "MetLife" },
          { href: "#case-object-edge", label: "Object Edge" },
        ],
      },
      {
        title: "Platforms",
        description:
          "WordPress, Higher Logic, commercetools, Frontastic Studio and Contentful.",
        relatedWork: [
          { href: "#case-ibm", label: "IBM" },
          { href: "#case-object-edge", label: "Object Edge" },
        ],
      },
      {
        title: "Applied AI",
        description:
          "Gemini and Grok APIs, prompt scoping, cross-validation of model responses and Copilot coding agents.",
        relatedWork: [{ href: "#personal-chatbot", label: "personal chatbot" }],
      },
      {
        title: "Lab",
        description:
          "Kubernetes fundamentals and Fedora Server in a personal home lab; this is hands-on lab experience, not production Kubernetes.",
      },
    ],
  },
  about: {
    eyebrow: "About",
    heading: "A little about me",
    description:
      "Full-stack engineer with a frontend focus, building web applications since 2019 across insurance, employee benefits, enterprise communities, e-commerce and digital publishing. I combine React and TypeScript interfaces with Node.js and Python APIs, SQL work and reusable components within third-party platform constraints. Based in São Paulo (UTC-3), fluent in English and professionally proficient in Spanish. Outside work, I play bass, love metal, play airsoft and previously taught English.",
    education:
      "BSc Computer Science · Faculdades Metropolitanas Unidas (FMU) · 2015",
  },
  contact: {
    eyebrow: "Contact",
    heading: "Let’s connect",
  },
  footer: "Back to top",
};

export const portugueseCopy: PortfolioCopy = {
  language: {
    navLabel: "Idioma",
    current: "PT",
    target: "EN",
    targetLang: "en",
    href: "/",
  },
  hero: {
    eyebrow: "Portfólio",
    role: "Engenheiro de Software Sênior Full-Stack",
    focus: "(foco em front-end)",
    positioning:
      "Engenharia full-stack com foco em front-end para produtos complexos e plataformas de terceiros.",
    details:
      "São Paulo, Brasil · UTC-3 · Inglês fluente · Espanhol profissional",
    availability:
      "Aberto a oportunidades remotas internacionais — como prestador de serviços ou em regime integral",
    photoPlaceholder: "Foto profissional a ser fornecida",
    professionalLinks: "Links profissionais",
    downloadEn: "Baixar CV (EN)",
    downloadPt: "Baixar CV (PT)",
    contact: "Contato",
  },
  navigation: {
    label: "Navegação principal",
    links: [
      { href: "#selected-work", label: "Trabalhos selecionados" },
      { href: "#experience", label: "Experiência" },
      { href: "#capabilities", label: "Capacidades" },
      { href: "#about", label: "Sobre" },
      { href: "#contact", label: "Contato" },
    ],
  },
  selectedWork: {
    eyebrow: "Trabalhos selecionados",
    heading: "Trabalhos selecionados",
    challenge: "Desafio",
    role: "Meu papel",
    delivered: "Entrega",
    stack: "Tecnologias",
  },
  cases: [
    {
      id: "case-ibm",
      client: "Decision · Cliente: IBM",
      title: "IBM TechXchange e IBM Community",
      challenge:
        "UI duplicada e restrições de plataformas de terceiros; algumas fontes de dados não tinham APIs disponíveis.",
      role: "Desenvolvedor Full-Stack.",
      delivered:
        "Construí mais de 20 páginas e web components; refatorei UI duplicada em componentes reutilizáveis; desenvolvi de forma independente um serviço Node.js para recuperar e formatar dados do Airtable; implementei web scraping, busca e filtros com múltiplos parâmetros; e corrigi defeitos de UI do Higher Logic sem acesso ao código-fonte da plataforma.",
      stack: [
        "Node.js",
        "Airtable",
        "WordPress",
        "Higher Logic",
        "Web Components",
        "Web scraping",
      ],
    },
    {
      id: "case-brasilseg",
      client: "Nova Tendência · Cliente: Brasilseg",
      title: "Biblioteca de componentes e starter reutilizável",
      challenge:
        "Código duplicado, dependências inconsistentes e comportamento divergente de UI entre equipes.",
      role: "Desenvolvedor Front-End Pleno.",
      delivered:
        "Construí uma biblioteca React reutilizável e um starter adotados por outras equipes; também entreguei telas internas de produção para seguros e APIs REST Java/Spring para dados de usuários e apólices.",
      stack: ["React", "Redux", "Java", "Spring", "APIs REST"],
    },
    {
      id: "case-object-edge",
      client: "Object Edge · Zenni Optical",
      title: "Loja headless e transição para commercetools",
      challenge:
        "Desenvolvimento da loja durante a transição do back-end Oracle para commercetools, com correções de inconsistências de formato de dados, além de uma prova de conceito headless para a equipe de vendas.",
      role: "Desenvolvedor Full-Stack.",
      delivered:
        "Implementei funcionalidades para a loja e corrigi dados; também codesenvolvi a prova de conceito de e-commerce headless.",
      stack: ["Oracle", "commercetools", "Frontastic Studio", "Contentful"],
    },
    {
      id: "case-metlife",
      client: "TCS · Cliente: MetLife",
      title: "Portal de parceiros e resumo de cotação odontológica",
      challenge:
        "Trabalho em APIs do portal de parceiros e criação de um novo fluxo de resumo de cotação de seguro odontológico.",
      role: "Desenvolvedor Full-Stack.",
      delivered:
        "Desenvolvi endpoints Groovy, incluindo download de PDFs de propostas; corrigi um erro de servidor em um fluxo de atualização de dados de usuário; e construí uma tela React de resumo da cotação, integrada a dados do back-end. A tela chegou a QA antes da transição da alocação.",
      stack: [
        "Groovy",
        "React",
        "Remix",
        "TypeScript",
        "Material UI",
        "Azure",
      ],
    },
  ],
  personalProject: {
    eyebrow: "Projeto pessoal",
    title: "Chatbot com validação cruzada de LLMs",
    description:
      "Construí um chatbot usando as APIs do Gemini e do Grok, com escopo de prompt definido e validação cruzada entre as respostas dos modelos.",
    tools: "Ferramentas",
    stack: ["API Gemini", "API Grok"],
  },
  experience: {
    eyebrow: "Experiência",
    heading: "Experiência profissional",
    entries: [
      {
        company: "Tata Consultancy Services",
        meta: "Desenvolvedor Web (Full-Stack) · nov. 2025–atual",
        blocks: [
          {
            heading: "Provedora de benefícios corporativos · nov. 2026–atual",
            bullets: [
              "Adapto consultas SQL definidas diretamente no back-end Node.js para apoiar uma migração de MySQL para SQL Server.",
              "Executo consultas nos dois bancos e comparo os resultados para validar a equivalência do comportamento.",
              "Executo os serviços da aplicação localmente com Docker para apoiar o desenvolvimento e os testes da migração.",
            ],
          },
          {
            heading: "MetLife · nov. 2025–mai. 2026",
            bullets: [
              "Desenvolvi endpoints Groovy para o Partner Web Portal, incluindo downloads de PDFs de propostas de seguro, e corrigi um erro de servidor que afetava um fluxo de atualização de dados de usuário.",
              "Construí uma tela de resumo de cotação odontológica com React, Remix, TypeScript e Material UI, integrada a dados do back-end; a funcionalidade chegou a QA antes da transição da alocação.",
              "Contribuí com testes unitários, correções de defeitos e deploys no Azure em desenvolvimento, QA e produção por fluxos compartilhados de chamados e aprovações.",
            ],
          },
        ],
      },
      {
        company: "Decision",
        meta: "Desenvolvedor Full-Stack · mai. 2023–ago. 2025 · Cliente: IBM",
        summary:
          "Entreguei páginas e web components para IBM Community e TechXchange, UI reutilizável e integrações Node.js/Airtable.",
      },
      {
        company: "Object Edge",
        meta: "Desenvolvedor Full-Stack · jul. 2022–jan. 2023",
        summary:
          "Trabalhei na transição da loja Zenni Optical e em uma prova de conceito de e-commerce headless.",
      },
      {
        company: "Editora Globo",
        meta: "Desenvolvedor Front-End · abr. 2022–jul. 2022",
        summary:
          "Integrei cotações da Nasdaq ao Valor Econômico e construí interface de assinatura de newsletter em JavaScript para o Backstage, usando templates Jinja; propus e introduzi React e Jest em projetos selecionados.",
      },
      {
        company: "Stefanini Brasil",
        meta: "Desenvolvedor Full-Stack · mai. 2021–abr. 2022 · Cliente: IBM",
        summary:
          "Mantive propriedades públicas do IBM.com e desenvolvi uma ferramenta React/Node.js para solicitação de permissão de uso de logotipos, que não chegou ao lançamento.",
      },
      {
        company: "Nova Tendência Informática",
        meta: "Desenvolvedor Front-End Pleno · abr. 2019–mai. 2021 · Cliente: Brasilseg",
        summary:
          "Entreguei telas de produção para seguros, uma biblioteca de componentes e starter adotados por outras equipes e APIs REST Java/Spring.",
      },
    ],
    earlierLabel: "Experiência anterior:",
    earlier:
      "TV Cultura — Assistente de Suporte de TI, jul. 2014–abr. 2019; Wizard — Professor de Inglês, fev.–jul. 2014; Rede Globo — Estagiário de Pesquisa e Desenvolvimento, abr.–dez. 2013.",
  },
  capabilities: {
    eyebrow: "Capacidades",
    heading: "Áreas de atuação",
    relatedWorkLabel: "Trabalhos relacionados",
    groups: [
      {
        title: "Front-end",
        description:
          "React, TypeScript, JavaScript, Next.js, Remix, Web Components, HTML, CSS, Sass, LESS, Material UI, IBM Carbon, Storybook, Styled Components, Tailwind CSS e Bootstrap.",
        relatedWork: [
          { href: "#case-brasilseg", label: "Brasilseg" },
          { href: "#case-metlife", label: "MetLife" },
          { href: "#case-ibm", label: "IBM" },
        ],
      },
      {
        title: "Back-end e dados",
        description:
          "Node.js, Python (Flask em experiência profissional; Django e FastAPI em projetos pessoais), Java/Spring, Groovy, APIs REST, GraphQL, MySQL, SQL Server, MongoDB e Redis (configuração básica e CRUD via Node.js), Airtable e web scraping.",
        relatedWork: [
          { href: "#case-ibm", label: "IBM" },
          { href: "#case-brasilseg", label: "Brasilseg" },
          { href: "#experience", label: "alocação atual na TCS" },
        ],
      },
      {
        title: "Cloud e entrega",
        description:
          "Deploys no Azure; uso profissional de Google Cloud Platform e IBM Cloud/Bluemix; Docker, Docker Compose e Podman; configuração profissional de CI/CD com CircleCI, Travis CI e Jenkins; Sonar, Jest e JUnit.",
        relatedWork: [
          { href: "#case-metlife", label: "MetLife" },
          { href: "#case-object-edge", label: "Object Edge" },
        ],
      },
      {
        title: "Plataformas",
        description:
          "WordPress, Higher Logic, commercetools, Frontastic Studio e Contentful.",
        relatedWork: [
          { href: "#case-ibm", label: "IBM" },
          { href: "#case-object-edge", label: "Object Edge" },
        ],
      },
      {
        title: "IA aplicada",
        description:
          "APIs do Gemini e do Grok, definição de escopo para prompts, validação cruzada de respostas de modelos e agentes de codificação com Copilot.",
        relatedWork: [
          { href: "#personal-chatbot", label: "chatbot pessoal" },
        ],
      },
      {
        title: "Laboratório",
        description:
          "Fundamentos de Kubernetes e Fedora Server em laboratório doméstico; experiência prática de laboratório, não uso de Kubernetes em produção.",
      },
    ],
  },
  about: {
    eyebrow: "Sobre",
    heading: "Um pouco sobre mim",
    description:
      "Engenheiro full-stack com foco em front-end, desenvolvendo aplicações web desde 2019 em seguros, benefícios corporativos, comunidades empresariais, e-commerce e publicação digital. Combino interfaces React e TypeScript com APIs Node.js e Python, SQL e componentes reutilizáveis dentro das restrições de plataformas de terceiros. Moro em São Paulo (UTC-3), sou fluente em inglês e tenho proficiência profissional em espanhol. Fora do trabalho, sou contrabaixista e metaleiro, jogo airsoft e já fui professor de inglês.",
    education:
      "Bacharel em Ciência da Computação · Faculdades Metropolitanas Unidas (FMU) · 2015",
  },
  contact: {
    eyebrow: "Contato",
    heading: "Vamos conversar",
  },
  footer: "Voltar ao topo",
};
