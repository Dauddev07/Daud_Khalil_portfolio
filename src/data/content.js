export const profile = {
  name: 'Daud Khalil',
  firstName: 'Daud',
  roles: [
    'Associate Software Engineer',
    'Full-Stack Developer',
    'AI/ML Engineer',
    'React & Next.js Developer',
    'Nest.js & FastAPI Developer',
  ],
  tagline: 'Associate Software Engineer · Full-Stack & AI/ML',
  location: 'Bahawalpur, Pakistan',
  email: 'daudkhalil101@gmail.com',
  phone: '+92 327 6058089',
  phoneHref: '+923276058089',
  github: 'https://github.com/Dauddev07',
  linkedin: 'https://www.linkedin.com/in/daud-khalil-558913308/',
  resume: '/Daud_Khalil_Resume.pdf',
  summary:
    'Associate Software Engineer at Techverx, building multi-tenant SaaS products with React, Next.js, Nest.js, FastAPI and PostgreSQL. I own features end to end, from database design and secure APIs to responsive interfaces, and I bring hands-on experience in applied AI with LangChain agents, RAG pipelines and deep learning.',
  intro: [
    'I am a Computer Science undergraduate at the Islamia University of Bahawalpur, in my 7th semester with a 3.75 CGPA, and an Associate Software Engineer at Techverx in Lahore. I like the part of the job where a feature stops being an idea and becomes a product people actually log into.',
    'On the product side I build interfaces in React and Next.js, REST APIs with Nest.js and FastAPI, and data models in PostgreSQL. On the AI side I work with Python, LangChain agents, RAG pipelines and vector databases.',
    'I joined Techverx as an AI/ML intern, where I built and deployed an AI-powered clinic management system and delivered UI features for PMO Vision 360. I then moved into a full-time role on a multi-tenant SaaS platform for restaurants and retail, working across its POS, online ordering website, console and backoffice.',
  ],
}

export const stats = [
  { value: '5', suffix: '+ mo', label: 'Industry experience' },
  { value: '10', suffix: '+', label: 'Projects shipped' },
  { value: '5', suffix: '+', label: 'Live deployments' },
  { value: '3.75', suffix: '/4.0', label: 'Current CGPA' },
]

export const skillGroups = [
  {
    title: 'AI Engineering',
    caption: 'LLM features that ship, not demos',
    items: [
      'Python',
      'LangChain',
      'LLM Agents',
      'RAG Pipelines',
      'Vector Databases',
      'ChromaDB',
      'Embeddings',
      'Intent Routing',
      'Groq / LangSmith',
    ],
  },
  {
    title: 'Backend',
    caption: 'APIs, data models and auth',
    items: [
      'FastAPI',
      'Nest.js',
      'Node.js / Express',
      'PostgreSQL',
      'MongoDB',
      'SQLAlchemy',
      'Alembic',
      'JWT Auth',
      'REST APIs',
    ],
  },
  {
    title: 'Frontend',
    caption: 'Interfaces people enjoy using',
    items: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    title: 'Tools & Delivery',
    caption: 'From local dev to production',
    items: ['Git & GitHub', 'Docker', 'Vite', 'Vercel', 'Render', 'Postman', 'Agile / Jira'],
  },
]

export const marqueeSkills = [
  'Python',
  'FastAPI',
  'LangChain',
  'React',
  'Next.js',
  'Nest.js',
  'PostgreSQL',
  'LLM Agents',
  'RAG',
  'Docker',
  'MongoDB',
  'TypeScript',
  'Vector DBs',
  'JWT Auth',
  'ChromaDB',
]

export const experience = [
  {
    role: 'Associate Software Engineer',
    company: 'Techverx',
    location: 'Lahore, Pakistan',
    period: 'Sep 2026 — Present',
    length: 'Current',
    summary:
      'Moved from internship to a full-time role on a multi-tenant SaaS platform for restaurant and retail businesses, contributing across its POS, online ordering website, console and backoffice.',
    points: [
      'Work across the full stack, building React and Next.js interfaces and Nest.js APIs, and taking features from requirements through code review to release in an Agile team.',
      'Improved the UI and user experience across the platform\'s apps, including the online ordering website.',
      'Contributed to core areas such as access control, two-factor authentication, and store and employee management.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Nest.js', 'Prisma', 'PostgreSQL'],
  },
  {
    role: 'AI/ML Intern',
    company: 'Techverx',
    location: 'Lahore, Pakistan',
    period: 'Jun 2026 — Sep 2026',
    length: '3 months',
    summary:
      'Worked across an enterprise project-management platform and an AI healthcare product — shipping production UI features on one and building the other from design through live deployment.',
    points: [
      'Contributed to PMO Vision 360, an enterprise Jira-style project management platform, owning a range of UI features across the task and project workspace.',
      'Built a GitHub integration that links repository activity — branches, commits and pull requests — directly to tasks inside the platform.',
      'Designed and shipped the comments system in the task UI, giving teams threaded discussion in the place where work actually happens.',
      'Built the AI-Powered Clinic Management System as the core internship project: FastAPI backend, React frontend and a LangChain chatbot.',
      'Took that project from design through to a live, deployed product on Render and Vercel.',
    ],
    stack: ['React', 'FastAPI', 'LangChain', 'PostgreSQL', 'GitHub API', 'Python'],
  },
]

export const education = [
  {
    degree: "Bachelor's in Computer Science",
    school: 'Islamia University of Bahawalpur',
    period: '2023 — 2027',
    detail: '7th Semester · CGPA 3.75 / 4.0',
  },
  {
    degree: 'Intermediate in Computer Science',
    school: 'Army Public School, Noor Mahal Campus',
    period: '2021 — 2023',
    detail: 'Grade A',
  },
]

export const languages = [
  { name: 'Urdu', level: 'Native' },
  { name: 'English', level: 'Fluent' },
]

export const projects = [
  {
    id: 'clinic',
    title: 'AI-Powered Clinic Management System',
    category: 'AI/ML · Full-Stack',
    year: '2026',
    featured: true,
    accent: 'from-accent/14 via-accent-deep/6 to-transparent',
    tagline: 'Multi-tenant clinic platform with an AI triage and booking chatbot.',
    description:
      'A production healthcare platform where each clinic is its own tenant. Patients talk to an AI chatbot that triages symptoms, routes them to the right department and books, reschedules or cancels appointments in real time — while admins run departments, doctors, shifts and analytics from a dedicated dashboard.',
    highlights: [
      'Multi-tenant architecture with superadmin, admin and patient roles — every table scoped by a clinic_id resolved server-side from a verified JWT, never from client input.',
      'LangChain chatbot with a deterministic intent router in front of three specialist agents (symptom triage, appointment booking, clinic info), so most turns resolve without an LLM call at all.',
      'RAG knowledge base on ChromaDB with BM25 + embedding ensemble retrieval and hosted BGE embeddings, keeping the service lightweight in production.',
      'Admin dashboard with booking analytics in Recharts, doctor roster management and CSV bulk import.',
      'APScheduler background jobs send scheduled reminders for upcoming appointments.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'LangChain',
      'ChromaDB',
      'React 19',
      'Recharts',
      'Docker',
    ],
    links: {
      live: 'https://ai-powered-clinic-management-system.vercel.app',
      code: 'https://github.com/Dauddev07/AI-Powered-Clinic-Management-System',
    },
  },
  {
    id: 'pmo',
    title: 'PMO Vision 360',
    category: 'Enterprise · Full-Stack',
    year: '2026',
    featured: true,
    accent: 'from-haze-glow/16 via-haze-glow/6 to-transparent',
    tagline: 'Jira-style project management platform — built during my Techverx internship.',
    description:
      'An enterprise project and portfolio management platform in the Jira family: projects, boards, sprints and task workspaces for delivery teams. Over a three-month internship in Lahore I worked across its UI surface and shipped two features end to end — a GitHub integration and the task comments system.',
    highlights: [
      'Owned a range of UI tasks across the project and task workspace, working to production standards in an enterprise codebase.',
      'Built a GitHub integration that connects repositories to the platform and surfaces branches, commits and pull requests against the tasks they belong to.',
      'Designed and shipped the comments section inside the task UI, giving teams threaded discussion directly on each task.',
      'Collaborated with the product and engineering team through an Agile delivery cycle.',
    ],
    stack: ['React', 'TypeScript', 'Nest.js', 'PostgreSQL', 'GitHub API', 'REST APIs'],
    links: {
      org: 'https://github.com/pmo360view',
    },
    privateRepo: true,
  },
  {
    id: 'pocket-manager',
    title: 'Pocket Manager',
    category: 'Full-Stack · Personal Finance',
    year: '2026',
    accent: 'from-accent/12 via-haze-glow/6 to-transparent',
    tagline: 'Personal finance app I use every day to keep track of every rupee.',
    description:
      'A full-stack personal finance manager for income, spending, multiple accounts and savings, loans with repayment history, and expected and recurring payments, with a mobile-first interface built for daily use.',
    highlights: [
      'Tracks income, spending, multiple accounts and savings, loans with repayments, and recurring payments in one place.',
      'Secure sign-in with NextAuth and bcrypt, plus instant (optimistic) UI updates.',
      'Versioned TypeORM migrations, deployed on Vercel with a Neon PostgreSQL database.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'TypeORM', 'PostgreSQL', 'NextAuth'],
    links: {
      live: 'https://mypocketmanager.vercel.app',
    },
  },
  {
    id: 'beancraft',
    title: 'BeanCraft',
    category: 'MERN · Full-Stack',
    year: '2026',
    accent: 'from-amber-600/14 via-accent-deep/6 to-transparent',
    tagline: 'Full-stack coffee shop platform with storefront, checkout and admin operations.',
    description:
      'A MERN monorepo storefront: customers browse categories, build a cart, check out and review delivered orders, while the shop runs its catalogue and order pipeline from a separate admin area.',
    highlights: [
      'JWT auth with protect / adminOnly middleware and a full customer order history.',
      'Order lifecycle with accept, deliver and cancel rules enforced in both API and UI.',
      'Post-delivery review flow with one review per product per user and automatic product rating recalculation.',
      'Live updates through periodic refresh and visibility-based refetch.',
    ],
    stack: ['React 19', 'Express 5', 'MongoDB', 'Mongoose', 'JWT', 'Vite'],
    links: {
      live: 'https://beancraft-mern.vercel.app',
      code: 'https://github.com/Dauddev07/beancraft-mern',
    },
  },
  {
    id: 'invoice',
    title: 'Invoice Studio',
    category: 'Frontend',
    year: '2026',
    accent: 'from-stone-300/12 via-haze-glow/6 to-transparent',
    tagline: 'Production-style invoice generator with live preview and PDF/PNG export.',
    description:
      'A no-backend invoice tool: build invoices with drag-and-drop line items, watch a live preview update as you type, switch templates and currencies, and export straight to PDF or PNG.',
    highlights: [
      'Drag-and-drop line item reordering via @dnd-kit with automatic subtotal, tax and discount maths.',
      'Four templates and locale-aware multi-currency formatting (USD, PKR, EUR, GBP).',
      'Zustand + localStorage persistence across sessions, with multiple invoices and auto numbering.',
      'PDF/PNG export through lazy-loaded html2canvas and jsPDF to keep the initial bundle small.',
    ],
    stack: ['React 19', 'Vite', 'Zustand', '@dnd-kit', 'jsPDF', 'html2canvas'],
    links: {
      live: 'https://invoice-generator-eight-jade.vercel.app',
      code: 'https://github.com/Dauddev07/Invoice-Generator',
    },
  },
  {
    id: 'admin',
    title: 'Analytics Admin Dashboard',
    category: 'Frontend',
    year: '2026',
    accent: 'from-haze-glow/12 via-accent/6 to-transparent',
    tagline: 'Data-dense admin interface with charts, tables and responsive layout.',
    description:
      'A React admin dashboard built around real interface problems — dense data tables, chart-driven summaries and a layout that holds up from wide desktop down to mobile.',
    highlights: [
      'Chart-driven overview with reusable, themeable dashboard widgets.',
      'Sortable, filterable data tables built as composable React components.',
      'Responsive shell with a collapsible navigation sidebar.',
    ],
    stack: ['React', 'JavaScript', 'CSS', 'Vite'],
    links: {
      live: 'https://admin-dashboard-app-ten-tau.vercel.app',
      code: 'https://github.com/Dauddev07/Admin-Dashboard',
    },
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
