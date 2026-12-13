/* =========================================================
   CONTEÚDO DO PORTFÓLIO — edite aqui.
   Cada texto tem versão { pt, en }.
   Procure por "TODO" para ver o que falta completar.
   ========================================================= */

const PROFILE = {
  name: "Salomão Pena",
  githubUser: "salomaopena",
  // TODO: coloque o seu email de contacto (deixe "" para esconder o botão)
  email: "spenna.live@gmail.com",
  socials: {
    github: "https://github.com/salomaopena",
    linkedin: "https://www.linkedin.com/in/salomaopena/",
    youtube: "https://www.youtube.com/@salomaopena",
  },
  // Opcional: número WhatsApp só com dígitos e indicativo (ex.: "244923000000"). Vazio = sem botão.
  whatsapp: "5534999299933",
  orcid: "https://orcid.org/0000-0001-5973-0612",
  // Estatísticas de visitas (GoatCounter): coloque o código da sua conta, ex.: "salomaopena". Vazio = desligado.
  goatcounter: "salomao",
  lattes: "http://lattes.cnpq.br/6155727022327649",
  // Vídeos do YouTube em destaque. O "id" é o código no fim do link (youtube.com/watch?v=ID).
  // Para trocar: copie o ID do vídeo, o título e a data de publicação. Vazio = só o botão do canal.
  youtubeVideos: [
    { id: "n8JMpc3S1as", title: "Por que treinar IA sem internet?", date: "2026-10-27" },
    { id: "h1Xoj5KGB0I", title: "Aula 03.6 · Chave primária, chave estrangeira e integridade referencial", date: "2026-12-12" },
    { id: "XX-NLy-Fjy8", title: "Aula 03.5 · Projeto Biblioteca: construindo o DER completo no brModelo", date: "2026-12-09" },
    { id: "IaSAjD6Y8Og", title: "Aula 03.4 · Ferramentas de modelagem na prática", date: "2026-10-19" },
    { id: "uOAYLi--3dY", title: "Aula 03.2 · Cardinalidade e grau de relacionamento 1:1, 1:N, N:M", date: "2026-10-14" },
    { id: "fZovYQRosrI", title: "Aula 03.1 · Notação de Chen vs Crow's Foot: qual usar e por quê?", date: "2026-10-14" },
  ],
};

/* Textos fixos da interface */
const I18N = {
  pt: {
    "nav.about": "Sobre",
    "nav.skills": "Competências",
    "nav.projects": "Projetos",
    "nav.research": "Investigação",
    "nav.experience": "Experiência",
    "nav.contact": "Contacto",
    "hero.greeting": "Olá, eu sou",
    "hero.lead":
      "Desenvolvo aplicações web seguras e escaláveis, investigo IA aplicada à cibersegurança e ensino tecnologia a mais de mil alunos.",
    "hero.ctaProjects": "Ver projetos",
    "hero.ctaContact": "Fale comigo",
    "hero.location": "Uberlândia, Brasil",
    "about.kicker": "Sobre mim",
    "about.title": "Transformar conhecimento técnico em impacto real",
    "about.p1":
      "Sou doutorando em Ciência da Computação na Universidade Federal de Uberlândia (bolsista CAPES), professor efetivo no ISCED-Huíla (Angola) e mestre em Engenharia Informática e Tecnologia Web pela Universidade Aberta. Há mais de 8 anos desenvolvo software web e mobile. Trabalho com Python, PHP, Dart e JavaScript, usando frameworks como Laravel, CodeIgniter 4, Django, Flask, Node.js e Flutter.",
    "about.p2":
      "Construo plataformas de e-learning, sistemas institucionais e APIs com foco em segurança (RBAC, JWT, OAuth2). Investigo inteligência artificial aplicada à cibersegurança, com um sistema de deteção de intrusão registado no INPI, e oriento projetos académicos.",
    "about.open": "Aberto a parcerias, projetos inovadores, mentoria e palestras.",
    "skills.kicker": "Stack",
    "skills.title": "Competências técnicas",
    "projects.kicker": "Portfólio",
    "projects.title": "Projetos em destaque",
    "projects.all": "Todos",
    "projects.more": "Mais no GitHub",
    "projects.moreSub": "Repositórios atualizados recentemente",
    "projects.viewAll": "Ver todos os repositórios",
    "projects.code": "Código",
    "projects.visit": "Visitar",
    "research.kicker": "Académico",
    "research.title": "Investigação & publicações",
    "exp.kicker": "Percurso",
    "exp.title": "Experiência",
    "edu.title": "Formação académica",
    "cert.title": "Certificações & distinções",
    "research.profiles": "Perfis académicos",
    "contact.whatsapp": "WhatsApp",
    "yt.kicker": "Conteúdo",
    "yt.title": "Ensino tecnologia no YouTube",
    "yt.text":
      "Aulas e tutoriais sobre programação, desenvolvimento web, Python e segurança, em português.",
    "yt.cta": "Visitar o canal",
    "yt.play": "Ver vídeo",
    "contact.kicker": "Contacto",
    "contact.title": "Vamos construir algo juntos?",
    "contact.text":
      "Tem um projeto, uma proposta de colaboração ou um convite para palestra? Envie uma mensagem.",
    "contact.email": "Enviar email",
    "footer.made": "Feito com HTML, CSS e JavaScript · Hospedado no GitHub Pages",
    "theme.toggle": "Alternar tema",
    "menu.toggle": "Abrir menu",
    "lang.toggle": "Mudar idioma para inglês",
    "gh.loading": "A carregar repositórios…",
    "gh.updated": "Atualizado",
  },
  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.research": "Research",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "hero.greeting": "Hi, I'm",
    "hero.lead":
      "I build secure, scalable web applications, research AI for cybersecurity, and teach technology to more than a thousand students.",
    "hero.ctaProjects": "View projects",
    "hero.ctaContact": "Get in touch",
    "hero.location": "Uberlândia, Brazil",
    "about.kicker": "About me",
    "about.title": "Turning technical knowledge into real-world impact",
    "about.p1":
      "I'm a PhD candidate in Computer Science at the Federal University of Uberlândia (CAPES scholarship), a tenured lecturer at ISCED-Huíla (Angola), and hold an MSc in Computer Engineering and Web Technology from Universidade Aberta. I have been building web and mobile software for over 8 years. I work with Python, PHP, Dart and JavaScript, using frameworks such as Laravel, CodeIgniter 4, Django, Flask, Node.js and Flutter.",
    "about.p2":
      "I build e-learning platforms, institutional systems and APIs with a focus on security (RBAC, JWT, OAuth2). My research applies artificial intelligence to cybersecurity, including an intrusion detection system registered with INPI (Brazil), and I supervise academic projects.",
    "about.open": "Open to partnerships, innovative projects, mentoring and talks.",
    "skills.kicker": "Stack",
    "skills.title": "Technical skills",
    "projects.kicker": "Portfolio",
    "projects.title": "Featured projects",
    "projects.all": "All",
    "projects.more": "More on GitHub",
    "projects.moreSub": "Recently updated repositories",
    "projects.viewAll": "See all repositories",
    "projects.code": "Code",
    "projects.visit": "Visit",
    "research.kicker": "Academic",
    "research.title": "Research & publications",
    "exp.kicker": "Journey",
    "exp.title": "Experience",
    "edu.title": "Education",
    "cert.title": "Certifications & awards",
    "research.profiles": "Academic profiles",
    "contact.whatsapp": "WhatsApp",
    "yt.kicker": "Content",
    "yt.title": "I teach technology on YouTube",
    "yt.text":
      "Lessons and tutorials on programming, web development, Python and security, in Portuguese.",
    "yt.cta": "Visit the channel",
    "yt.play": "Play video",
    "contact.kicker": "Contact",
    "contact.title": "Shall we build something together?",
    "contact.text":
      "Have a project, a collaboration idea or a speaking invitation? Send me a message.",
    "contact.email": "Send email",
    "footer.made": "Built with HTML, CSS and JavaScript · Hosted on GitHub Pages",
    "theme.toggle": "Toggle theme",
    "menu.toggle": "Open menu",
    "lang.toggle": "Switch language to Portuguese",
    "gh.loading": "Loading repositories…",
    "gh.updated": "Updated",
  },
};

/* Frases que rodam no hero */
const ROLES = {
  pt: ["Full-Stack Developer", "Doutorando em Ciência da Computação", "Investigador em Cibersegurança & IA", "Professor Universitário"],
  en: ["Full-Stack Developer", "PhD Candidate in Computer Science", "Cybersecurity & AI Researcher", "University Lecturer"],
};

/* Faixa de destaques logo abaixo do hero */
const HIGHLIGHTS = [
  { big: "PhD", label: { pt: "Doutorando em Ciência da Computação · UFU", en: "PhD candidate in Computer Science · UFU" } },
  { big: "INPI", label: { pt: "Software SAC-LSTM IDS registado em 2025", en: "SAC-LSTM IDS software registered in 2025" } },
  { big: "6", label: { pt: "publicações científicas", en: "scientific publications" } },
  { big: "8+", label: { pt: "anos a desenvolver software", en: "years building software" } },
  { big: "1k+", label: { pt: "alunos em cursos de programação", en: "students in programming courses" } },
];

/* Competências. icon = classe Devicon (https://devicon.dev) ou null */
const SKILLS = [
  {
    title: { pt: "Linguagens", en: "Languages" },
    items: [
      { name: "Python", icon: "devicon-python-plain" },
      { name: "PHP", icon: "devicon-php-plain" },
      { name: "JavaScript", icon: "devicon-javascript-plain" },
      { name: "Dart", icon: "devicon-dart-plain" },
      { name: "SQL", icon: "devicon-azuresqldatabase-plain" },
    ],
  },
  {
    title: { pt: "Frameworks", en: "Frameworks" },
    items: [
      { name: "Laravel", icon: "devicon-laravel-original" },
      { name: "CodeIgniter 4", icon: "devicon-codeigniter-plain" },
      { name: "Django", icon: "devicon-django-plain" },
      { name: "Flask", icon: "devicon-flask-original" },
      { name: "Node.js", icon: "devicon-nodejs-plain" },
      { name: "Flutter", icon: "devicon-flutter-plain" },
    ],
  },
  {
    title: { pt: "Dados", en: "Data" },
    items: [
      { name: "MySQL", icon: "devicon-mysql-original" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { name: "Jupyter", icon: "devicon-jupyter-plain" },
      { name: "ETL / Data Warehouse", icon: null },
    ],
  },
  {
    title: { pt: "Segurança", en: "Security" },
    items: [
      { name: "JWT", icon: null },
      { name: "OAuth2", icon: null },
      { name: "RBAC", icon: null },
      { name: { pt: "Criptografia de dados", en: "Data encryption" }, icon: null },
      { name: "IDS", icon: null },
    ],
  },
  {
    title: { pt: "IA & Visão Computacional", en: "AI & Computer Vision" },
    items: [
      { name: "YOLO", icon: null },
      { name: "OpenCV", icon: "devicon-opencv-plain" },
      { name: "PyTorch", icon: "devicon-pytorch-original" },
      { name: "Transformers", icon: null },
    ],
  },
  {
    title: { pt: "Arquitetura & Ferramentas", en: "Architecture & Tools" },
    items: [
      { name: "REST API", icon: null },
      { name: "MVC", icon: null },
      { name: "Clean Architecture", icon: null },
      { name: "SOLID / DDD", icon: null },
      { name: "Git", icon: "devicon-git-plain" },
      { name: "Linux", icon: "devicon-linux-plain" },
    ],
  },
];

/* Categorias do filtro de projetos */
const CATEGORIES = {
  web: { pt: "Web", en: "Web" },
  ai: { pt: "IA & Dados", en: "AI & Data" },
  mobile: { pt: "Mobile", en: "Mobile" },
};

const PROJECTS = [
  {
    name: "SAC-LSTM IDS",
    url: "https://zenodo.org/records/17095975",
    category: "ai",
    desc: {
      pt: "Sistema de deteção de intrusão para IoT que combina Soft Actor-Critic, LSTM e otimização bayesiana. Programa de computador registado no INPI (BR512026001226-0).",
      en: "Intrusion detection system for IoT combining Soft Actor-Critic, LSTM and Bayesian optimization. Software registered with Brazil's INPI (BR512026001226-0).",
    },
    tags: ["Python", "Deep RL", "LSTM", "INPI"],
  },
  {
    name: { pt: "Repositório Institucional ISCED-Huíla", en: "ISCED-Huíla Institutional Repository" },
    url: "https://repositorio.isced-huila.ed.ao/",
    category: "web",
    desc: {
      pt: "Repositório académico da instituição (2022–2024). Coordenei o projeto com uma equipa de 4 estudantes de graduação.",
      en: "The institution's academic repository (2022–2024). I coordinated the project with a team of 4 undergraduate students.",
    },
    tags: ["Web", { pt: "Coordenação", en: "Coordination" }],
  },
  {
    name: "CIGBurguer",
    repo: "cigburguer",
    category: "web",
    desc: {
      pt: "Ecossistema para restaurantes: app de pedidos para clientes, backoffice de gestão e painel de cozinha em tempo real.",
      en: "Restaurant ecosystem: customer ordering app, management back office and real-time kitchen dashboard.",
    },
    tags: ["PHP", "CodeIgniter 4", "MySQL"],
    extra: ["cigoffice", "cig-kitchen", "cigappcli"],
  },
  {
    name: "Queue System",
    repo: "queuesystem",
    category: "web",
    desc: {
      pt: "Sistema de gestão de filas, senhas e atendimento para balcões de serviço.",
      en: "Queue, ticket and service management system for service desks.",
    },
    tags: ["Laravel", "Blade", "MySQL"],
  },
  {
    name: "Soletrar",
    repo: "soletrar",
    category: "web",
    desc: {
      pt: "Aplicação web para um concurso nacional de soletração: inscrições, rondas e pontuação.",
      en: "Web app for a national spelling contest: registrations, rounds and scoring.",
    },
    tags: ["CodeIgniter 4", "MySQL"],
  },
  {
    name: "School API",
    repo: "school_api",
    category: "web",
    desc: {
      pt: "API REST para gestão escolar: alunos, turmas e matrículas, com autenticação.",
      en: "REST API for school management: students, classes and enrolments, with authentication.",
    },
    tags: ["PHP", "REST", "JWT"],
  },
  {
    name: "Sentry-PSID8",
    repo: "sentry-psid8",
    category: "ai",
    desc: {
      pt: "Detector single-stage com memória temporal de features para deteção em vídeo.",
      en: "Single-stage detector with temporal feature memory for video detection.",
    },
    tags: ["Python", "PyTorch", "YOLO"],
  },
  {
    name: "HEIAuthRisk",
    repo: "HEIAuthRisk",
    category: "ai",
    desc: {
      pt: "Dataset de referência anonimizado de eventos de login em Cloud Identity para análise de risco de autenticação.",
      en: "Anonymized benchmark dataset of Cloud Identity login events for authentication risk analysis.",
    },
    tags: ["Dataset", "Cybersecurity", "Jupyter"],
  },
  {
    name: "CCTV-SPCrime",
    repo: "CCTV-SPCrime",
    category: "ai",
    desc: {
      pt: "Dataset de imagens de vigilância para incidentes de segurança pública.",
      en: "Surveillance image dataset for public safety incidents.",
    },
    tags: ["Computer Vision", "Dataset", "Jupyter"],
  },
  {
    name: "Kubico",
    repo: "kubico",
    category: "mobile",
    desc: {
      pt: "Aplicação mobile multiplataforma desenvolvida em Flutter.",
      en: "Cross-platform mobile application built with Flutter.",
    },
    tags: ["Flutter", "Dart"],
  },
];

/* Publicações — fontes: Lattes e ORCID (títulos no idioma original) */
const PUBLICATIONS = [
  {
    year: 2025,
    type: { pt: "Registo de software · INPI", en: "Software registration · INPI" },
    title: "SAC-LSTM IDS (BR512026001226-0)",
    venue: "INPI · Universidade Federal de Uberlândia · com S. Nomura",
    url: "",
  },
  {
    year: 2025,
    type: { pt: "Artigo em evento", en: "Conference paper" },
    title: "SAC&LSTM: Uma nova arquitetura adaptativa para otimização multiobjetivo de hiperparâmetros em IDS",
    venue: "I Seminário de Segurança Cibernética e Privacidade de Dados · Manaus · com S. E. Quincozes e S. Nomura",
    url: "https://doi.org/10.5281/zenodo.17095975",
  },
  {
    year: 2025,
    type: { pt: "Capítulo de livro", en: "Book chapter" },
    title: "Digital skills for the future: evaluation of computer training for ISCED-Huíla administrative staff",
    venue: "Livro de Atas do XVIII Congresso Internacional Galego-Português de Psicopedagogia · UMinho",
    url: "",
  },
  {
    year: 2025,
    type: { pt: "Capítulo de livro", en: "Book chapter" },
    title: "Contributo dos jogos sérios no aprendizado da lógica: um estudo de caso no ensino técnico-profissional",
    venue: "Saberes Compartilhados: Reflexões e práticas em uma Comunidade de Aprendizagem · Editora Poisson",
    url: "https://doi.org/10.36229/978-65-5866-521-2.cap.06",
  },
  {
    year: 2022,
    type: { pt: "Artigo", en: "Article" },
    title: "Implementation of a Learning Management System (LMS) in an Angolan higher education institution: a systematic literature review",
    venue: "17th Iberian Conference on Information Systems and Technologies (CISTI 2022) · IEEE",
    url: "https://ieeexplore.ieee.org/document/9820406",
  },
  {
    year: 2022,
    type: { pt: "Capítulo de livro", en: "Book chapter" },
    title: "Capacitação docente no âmbito das práticas de ensino à distância online: fundamentos e ações formativas",
    venue: "Formação, criando pontes entre o presente e o futuro · Pimenta Cultural",
    url: "https://doi.org/10.31560/pimentacultural/2022.473.85-103",
  },
];

/* Experiência — fontes: LinkedIn (PDF), Lattes, ORCID e README do GitHub */
const EXPERIENCE = [
  {
    period: { pt: "Mar 2024 — atual", en: "Mar 2024 — present" },
    role: { pt: "Doutorando em Ciência da Computação · Bolsista CAPES", en: "PhD Candidate in Computer Science · CAPES scholar" },
    org: { pt: "Universidade Federal de Uberlândia (UFU) · Uberlândia, Brasil", en: "Federal University of Uberlândia (UFU) · Uberlândia, Brazil" },
    desc: {
      pt: "Investigação em cibersegurança com IA: AIBOT.GCUB, uma arquitetura de bot inteligente para tratar ameaças ligadas às vulnerabilidades OWASP, e o IDS SAC-LSTM, registado no INPI. Menção honrosa no I SSCPD (2025).",
      en: "AI-driven cybersecurity research: AIBOT.GCUB, an intelligent bot architecture for handling threats tied to OWASP vulnerabilities, and the SAC-LSTM IDS, registered with INPI. Honourable mention at the 1st SSCPD (2025).",
    },
  },
  {
    period: { pt: "Jan 2020 — atual", en: "Jan 2020 — present" },
    role: { pt: "Professor Efetivo & Desenvolvedor Full-Stack", en: "Tenured Lecturer & Full-Stack Developer" },
    org: { pt: "ISCED-Huíla · Dep. de Tecnologias de Informação e Comunicação · Lubango, Angola", en: "ISCED-Huíla · Dept. of Information and Communication Technology · Lubango, Angola" },
    desc: {
      pt: "Docência em Informática Educativa e orientação de projetos. Coordenei o website institucional (2020) e o Repositório Institucional (2022–2024), mantive a plataforma Moodle e criei um sistema de gestão de teses em CodeIgniter 4. Organizei o II CIECI (2025) e as Iªs Jornadas Científico-Pedagógicas (2022).",
      en: "Teaching in the Educational Computing programme and supervising projects. Coordinated the institutional website (2020) and the Institutional Repository (2022–2024), maintained the Moodle platform and built a thesis management system in CodeIgniter 4. Organised the 2nd CIECI (2025) and the 1st Scientific-Pedagogical Conference (2022).",
    },
  },
  {
    period: { pt: "Jul 2017 — Jan 2024", en: "Jul 2017 — Jan 2024" },
    role: { pt: "Desenvolvedor Full-Stack", en: "Full-Stack Developer" },
    org: "Fênix Innovation · Angola",
    desc: {
      pt: "Desenvolvimento e manutenção de aplicações web, do front-end ao back-end: interfaces responsivas, lógica de negócio, integração com APIs e serviços externos, e modelagem e gestão de bases de dados. Participei em todo o ciclo, do planeamento ao deploy, com revisões de código em equipas multidisciplinares.",
      en: "Built and maintained web applications end to end: responsive interfaces, business logic, API and external service integrations, and database modelling and management. Took part in the whole cycle, from planning to deployment, with code reviews in multidisciplinary teams.",
    },
  },
];

/* Formação — fontes: Lattes e ORCID */
const EDUCATION = [
  {
    period: { pt: "2024 — 2028 (previsto)", en: "2024 — 2028 (expected)" },
    degree: { pt: "Doutoramento em Ciência da Computação (em curso)", en: "PhD in Computer Science (in progress)" },
    org: { pt: "Universidade Federal de Uberlândia · Brasil · Bolsa CAPES", en: "Federal University of Uberlândia · Brazil · CAPES scholarship" },
    note: { pt: "Tese: AIBOT.GCUB, bot inteligente contra ameaças OWASP", en: "Thesis: AIBOT.GCUB, an intelligent bot against OWASP threats" },
  },
  {
    period: "2020 — 2022",
    degree: { pt: "Mestrado em Engenharia Informática e Tecnologia Web", en: "MSc in Computer Engineering and Web Technology" },
    org: { pt: "Universidade Aberta · Lisboa, Portugal", en: "Universidade Aberta · Lisbon, Portugal" },
    note: { pt: "Dissertação: Implementação de um LMS numa IES angolana", en: "Thesis: Implementing an LMS in an Angolan higher education institution" },
  },
  {
    period: "2014 — 2018",
    degree: { pt: "Licenciatura em Informática Educativa", en: "BSc in Educational Computing" },
    org: { pt: "ISCED-Huíla · Lubango, Angola", en: "ISCED-Huíla · Lubango, Angola" },
    note: { pt: "Monografia: Guia de práticas de laboratório de Redes de Computadores", en: "Thesis: Computer Networks lab practice guide" },
  },
];

/* Certificações & distinções — fontes: LinkedIn e Lattes */
const CERTIFICATIONS = [
  { name: { pt: "Menção Honrosa · I Seminário de Segurança Cibernética e Privacidade de Dados (SSCPD)", en: "Honourable Mention · 1st Cybersecurity and Data Privacy Seminar (SSCPD)" }, highlight: true },
  { name: { pt: "Investigação Cibernética (120h) · TI Academy", en: "Cyber Investigation (120h) · TI Academy" } },
  { name: { pt: "Imersão em Inteligência Artificial · UFU", en: "Artificial Intelligence Immersion · UFU" } },
  { name: { pt: "Introdução ao desenvolvimento de modelos de aprendizagem", en: "Introduction to machine learning model development" } },
  { name: { pt: "UI/UX Design · UFU", en: "UI/UX Design · UFU" } },
  { name: "Master em Python" },
];
