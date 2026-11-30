// All site content lives here. Components only read from this file.

export const profile = {
  name: 'Daud Khalil',
  first: 'Daud',
  last: 'Khalil',
  role: 'Associate Software Engineer',
  company: 'Techverx',
  title: 'Full-Stack & AI Engineer',
  pitch:
    'Turning ideas into fast, secure and scalable web products, with AI built in where it makes a real difference.',
  location: 'Bahawalpur, Pakistan',
  timeZone: 'Asia/Karachi',
  email: 'daudkhalil101@gmail.com',
  github: 'https://github.com/Dauddev07',
  linkedin: 'https://www.linkedin.com/in/daud-khalil-558913308/',
  resume: '/Daud_Khalil_Resume.pdf',
}

export const preloaderWords = ['Full-stack', 'AI / ML', 'SaaS', 'Welcome']

export const marqueeWords = ['Full-stack', 'AI / ML', 'SaaS', 'React', 'Nest.js', 'FastAPI']

// Shown word by word in the About section. Parts with `em: true` get the gold highlight.
export const aboutText = [
  { text: "I'm an " },
  { text: 'Associate Software Engineer', em: true },
  {
    text: ' who loves turning ideas into reliable, well-crafted software. I work across the full stack, from clean interfaces to secure APIs and databases, and bring AI into products where it truly helps. I care about writing code that lasts and building things people enjoy using every day.',
  },
]

export const stats = [
  { value: '5', label: '+ months in industry' },
  { value: '10', label: '+ projects shipped' },
  { value: '5', label: '+ live deployments' },
  { value: '3.75', label: 'CGPA · 7th semester' },
]

export const experience = [
  {
    period: 'Sep 2026 — Now',
    current: true,
    role: 'Associate Software Engineer',
    company: 'Techverx · Lahore',
    points: [
      'Moved from internship to a full-time role on a multi-tenant SaaS platform for restaurant and retail businesses.',
      'Work across its POS, online ordering website, console and backoffice with React, Next.js and Nest.js.',
      "Improved UI and UX across the platform's apps; contributed to access control and store and employee management.",
    ],
  },
  {
    period: 'Jun — Sep 2026',
    role: 'AI/ML Intern',
    company: 'Techverx · Lahore',
    points: [
      'Designed, built and deployed the AI-Powered Clinic Management System.',
      'Delivered UI features for PMO Vision 360, including a GitHub integration and threaded task comments.',
    ],
  },
]

// `visual` picks the illustration drawn on the right of each project panel.
export const projects = [
  {
    id: 'clinic',
    title: 'AI Clinic Management System',
    category: 'AI/ML · Full-stack',
    visual: 'chat',
    points: [
      'Multi-tenant platform with superadmin, admin and patient roles.',
      'Chatbot that triages symptoms and books, reschedules or cancels appointments.',
      'Intent router in front of 3 specialist agents; RAG with hybrid search.',
    ],
    stack: ['FastAPI', 'LangChain', 'ChromaDB', 'PostgreSQL', 'React'],
    live: 'https://ai-powered-clinic-management-system.vercel.app',
    code: 'https://github.com/Dauddev07/AI-Powered-Clinic-Management-System',
  },
  {
    id: 'pocket',
    title: 'Pocket Manager',
    category: 'Full-stack · Finance',
    visual: 'money',
    points: [
      'The finance app I use every day for income, spending, savings and loans.',
      'Secure sign-in with NextAuth and instant, optimistic UI updates.',
      'Versioned migrations on Vercel with PostgreSQL.',
    ],
    stack: ['Next.js', 'TypeScript', 'TypeORM', 'PostgreSQL'],
    live: 'https://mypocketmanager.vercel.app',
  },
  {
    id: 'beancraft',
    title: 'BeanCraft',
    category: 'MERN · Full-stack',
    visual: 'order',
    points: [
      'Coffee shop with cart, checkout, order tracking and an admin area.',
      'JWT auth with admin-only routes and full order history.',
      'Order lifecycle enforced in API and UI; verified reviews with auto ratings.',
      'Live updates via periodic refresh and refetch on tab focus.',
    ],
    stack: ['React 19', 'Express 5', 'MongoDB', 'JWT'],
    live: 'https://beancraft-mern.vercel.app',
    code: 'https://github.com/Dauddev07/beancraft-mern',
  },
  {
    id: 'pmo',
    title: 'PMO Vision 360',
    category: 'Enterprise · UI',
    visual: 'board',
    points: [
      'Enterprise, Jira-style project management platform (internship).',
      'GitHub integration linking branches, commits and PRs to tasks.',
      'Threaded comments inside the task view.',
    ],
    stack: ['React', 'TypeScript', 'Nest.js', 'GitHub API'],
    privateRepo: true,
  },
  {
    id: 'digit',
    title: 'Digit Recognizer',
    category: 'Machine learning',
    visual: 'digit',
    points: [
      'CNN trained on 70,000 MNIST images.',
      'Precision, recall and F1-score of 99.30%.',
      'Canvas preprocessing pipeline served through a Flask API.',
    ],
    stack: ['Python', 'TensorFlow', 'Flask'],
  },
  {
    id: 'invoice',
    title: 'Invoice Generator',
    category: 'Frontend',
    visual: 'invoice',
    points: [
      'Live preview and drag-and-drop line items.',
      '4 templates and 4 currencies (USD, PKR, EUR, GBP).',
      'PDF and PNG export, loaded only when needed.',
    ],
    stack: ['React', 'Vite'],
    live: 'https://invoice-generator-eight-jade.vercel.app',
  },
]

export const skills = [
  { group: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  {
    group: 'Backend',
    items: ['Nest.js', 'FastAPI', 'Node.js', 'Prisma', 'TypeORM', 'PostgreSQL', 'MongoDB', 'JWT · 2FA · RBAC'],
  },
  { group: 'AI / ML', items: ['Python', 'LangChain', 'LLM agents', 'RAG', 'ChromaDB', 'TensorFlow'] },
  { group: 'Tools', items: ['Git', 'Docker', 'Postman', 'Vercel', 'Render', 'Jira'] },
]

export const education = [
  {
    period: '2023 — 2027',
    degree: 'BS Computer Science',
    school: 'Islamia University of Bahawalpur · 7th semester',
    grade: '3.75',
  },
  {
    period: '2021 — 2023',
    degree: 'Intermediate in Computer Science',
    school: 'Army Public School, Noor Mahal Campus',
    grade: 'A',
  },
]
