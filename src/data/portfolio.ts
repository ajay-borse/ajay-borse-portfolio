export const PROFILE = {
  name: 'Ajay Borse',
  firstName: 'Ajay',
  lastName: 'Borse',
  roleShort: 'Full-Stack Developer',
  tagline:
    'Full-Stack Developer · Java · Spring Boot · React · TypeScript · Node.js · Python · PostgreSQL · Machine Learning & Generative AI',
  email: 'borseajay266@gmail.com',
  phone: '+91 7972944722',
  phoneHref: 'tel:+917972944722',
  location: 'Maharashtra, India',
  availability: 'Available for Work',
  socials: {
    linkedin: 'https://www.linkedin.com/in/ajay-borse-4a437a344/',
    github: 'https://github.com/ajay-borse',
    substack: 'https://substack.com/@ajayborse',
  },
  resumeUrl: '/Ajay_Borse_Resume.pdf',
  resumeFilename: 'Ajay_Borse_Resume.pdf',
  portraitUrl: '/images/ajay-portrait.png',
  aboutNarrative:
    'I am a Full-Stack Developer driven by curiosity and clean engineering. From architecting secure REST APIs in Java Spring Boot, Node.js, and Django to crafting responsive interfaces in React.js and TypeScript, I build software that solves real-world problems. Currently pursuing my MCA at MIT World Peace University, Pune, I love turning complex workflows into reliable, scalable systems — while actively exploring Data Structures, System Design, Machine Learning, and Generative AI.',
  aboutShort:
    'Full-Stack Developer pursuing MCA at MIT-WPU, Pune. Focused on scalable backend engineering, modern React interfaces, and applied AI.',
};

export interface ExperienceItem {
  id: string;
  period: string;
  location: string;
  role: string;
  organization: string;
  type: string;
  summary: string;
  bullets: string[];
  metric?: {
    value: string;
    label: string;
  };
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'kantex-intern',
    period: 'Aug 2026 – Dec 2026',
    location: 'Nashik (Hybrid)',
    role: 'Software Engineer Intern',
    organization: 'Kantex Technologies',
    type: 'Internship',
    summary:
      'Engineered the Expense Voucher Management System — digitizing employee expense creation, approval, and tracking with secure role-based workflows.',
    bullets: [
      'Built full-stack modules using Node.js, Express.js, React.js, Tailwind CSS, and PostgreSQL.',
      'Secured RESTful APIs with JWT authentication, strict RBAC guards, Prisma ORM schemas, digital signature uploads, and immutable audit trail logging.',
      'Authored 62 automated backend tests validating auth flows, permissions, edge cases, and CRUD operations with a 100% pass rate.',
      'Improved responsive frontend screens and accessibility across desktop and mobile viewports.',
    ],
    metric: {
      value: '62 / 62',
      label: 'Backend tests passing (100%)',
    },
  },
  {
    id: 'mit-wpu-placement',
    period: 'Nov 2025 – Aug 2026',
    location: 'Pune',
    role: 'Placement Cell Member',
    organization: 'MIT-WPU Placement Cell, Alumni & IR',
    type: 'Campus Role',
    summary:
      'Served as the key communication bridge between students and the Placement Cell team during recruitment drives.',
    bullets: [
      'Broadcast placement updates, internship opportunities, and recruitment schedules accurately.',
      'Assisted with campus recruitment coordination and student engagement initiatives.',
    ],
  },
];

export interface WorkflowStep {
  id: string;
  title: string;
  detail: string;
  tag: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  duration: string;
  accent: '#2F4BFF' | '#7C3AED';
  description: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
  previewType: 'voucher' | 'stockmind' | 'dairy';
  metricBadge: {
    value: string;
    label: string;
  };
  workflowSteps: WorkflowStep[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'expense-voucher',
    number: '01',
    title: 'Expense Voucher Management System',
    subtitle: 'Enterprise Approval & Audit Platform',
    duration: 'Aug 2026 – Nov 2026',
    accent: '#2F4BFF',
    description:
      'A full-stack platform built to digitize and streamline employee expense creation, role-based approval workflows, digital signature verification, and complete financial audit tracking.',
    highlights: [
      'Role-Based Access Control (RBAC) with JWT-secured RESTful APIs in Node.js & Express.js.',
      'PostgreSQL database architected cleanly with Prisma ORM and end-to-end audit trails.',
      'Digital signature uploads paired with responsive React.js & Tailwind CSS interfaces.',
      'Verified by 62 automated backend tests achieving a 100% pass rate.',
    ],
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM'],
    githubUrl: 'https://github.com/ajay-borse',
    previewType: 'voucher',
    metricBadge: {
      value: '62 / 62',
      label: 'Automated Tests Passed',
    },
    workflowSteps: [
      {
        id: 'ev-ui',
        title: 'Expense UI',
        detail: 'React + Tailwind multi-role screens',
        tag: 'CLIENT',
      },
      {
        id: 'ev-auth',
        title: 'JWT & RBAC API',
        detail: 'Node.js & Express route guards',
        tag: 'AUTH',
      },
      {
        id: 'ev-sign',
        title: 'Sign-off & Audit',
        detail: 'Digital signatures + mutation trail',
        tag: 'WORKFLOW',
      },
      {
        id: 'ev-db',
        title: 'PostgreSQL',
        detail: 'Prisma ORM · 62/62 tests passing',
        tag: 'DATA',
      },
    ],
  },
  {
    id: 'stockmind-ai',
    number: '02',
    title: 'StockMind AI',
    subtitle: 'AI Stock Prediction & Portfolio Manager',
    duration: 'Aug 2026 – Sep 2026',
    accent: '#7C3AED',
    description:
      'A fintech intelligence platform combining historical market analysis, next-day price-direction machine learning predictions, and unified portfolio, watchlist, and transaction management.',
    highlights: [
      'Predicts next-day stock price direction using the previous 10 days of historical data.',
      'Achieved approximately 74% accuracy across the evaluated historical dataset.',
      'Complete portfolio tracking, custom watchlists, and transaction history workflows.',
      'JWT-secured Django REST backend on Render paired with a Vercel-hosted frontend.',
    ],
    tech: ['Python', 'Django', 'Machine Learning', 'PostgreSQL', 'JavaScript', 'JWT'],
    liveUrl: 'https://stock-predictor-o486.vercel.app/login',
    githubUrl: 'https://github.com/ajay-borse',
    previewType: 'stockmind',
    metricBadge: {
      value: '~74%',
      label: 'Evaluated Dataset Accuracy',
    },
    workflowSteps: [
      {
        id: 'sm-data',
        title: '10-Day History',
        detail: 'Historical market price sequence',
        tag: 'INPUT',
      },
      {
        id: 'sm-ml',
        title: 'ML Direction Model',
        detail: 'Next-day prediction (~74% acc.)',
        tag: 'MODEL',
      },
      {
        id: 'sm-api',
        title: 'Django REST API',
        detail: 'JWT-secured backend on Render',
        tag: 'API',
      },
      {
        id: 'sm-ui',
        title: 'Portfolio & DB',
        detail: 'Watchlists, txns · PostgreSQL + Vercel',
        tag: 'APP',
      },
    ],
  },
  {
    id: 'dairy-erp',
    number: '03',
    title: 'Dairy ERP System',
    subtitle: 'Operations, Billing & Inventory Suite',
    duration: 'Jan 2026 – Apr 2026',
    accent: '#2F4BFF',
    description:
      'An end-to-end ERP solution engineered to manage daily dairy operations — unifying milk collection logs, customer accounts, automated billing cycles, inventory control, and reporting.',
    highlights: [
      'Streamlined daily milk collection entries with customer-level ledgers and accounts.',
      'Automated billing calculations reducing manual reconciliation across cycles.',
      'Real-time inventory tracking and structured operational report generation.',
      'Type-safe frontend backed by Java Spring Boot REST services and PostgreSQL.',
    ],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'TypeScript', 'REST APIs'],
    liveUrl: 'https://dairy-erp-alpha.vercel.app/',
    githubUrl: 'https://github.com/ajay-borse',
    previewType: 'dairy',
    metricBadge: {
      value: 'End-to-End',
      label: 'Collection · Billing · Inventory',
    },
    workflowSteps: [
      {
        id: 'de-entry',
        title: 'Collection & Ledger',
        detail: 'Daily logs & customer accounts',
        tag: 'INPUT',
      },
      {
        id: 'de-api',
        title: 'Spring Boot API',
        detail: 'Java REST services layer',
        tag: 'SERVICE',
      },
      {
        id: 'de-bill',
        title: 'Billing & Inventory',
        detail: 'Automated cycles & stock tracking',
        tag: 'LOGIC',
      },
      {
        id: 'de-db',
        title: 'PostgreSQL Reports',
        detail: 'Persistent operational reports',
        tag: 'DATA',
      },
    ],
  },
];

export type TechColumnKey = 'frontend' | 'languages' | 'backend' | 'storage' | 'tools';

export interface TechNode {
  id: string;
  label: string;
  column: TechColumnKey;
  row: number;
  shortIcon: string;
  projectIds: string[];
}

export const TECH_COLUMNS: { key: TechColumnKey; label: string; x: number }[] = [
  { key: 'frontend', label: 'Frontend & UI', x: 11 },
  { key: 'languages', label: 'Languages', x: 30.5 },
  { key: 'backend', label: 'Backend', x: 50 },
  { key: 'storage', label: 'Data & ORM', x: 69.5 },
  { key: 'tools', label: 'Security & AI', x: 89 },
];

export const TECH_NODES: TechNode[] = [
  // Frontend & UI
  { id: 'react', label: 'React.js', column: 'frontend', row: 0, shortIcon: 'Re', projectIds: ['expense-voucher'] },
  { id: 'tailwind', label: 'Tailwind CSS', column: 'frontend', row: 1, shortIcon: 'Tw', projectIds: ['expense-voucher'] },
  { id: 'ts', label: 'TypeScript', column: 'frontend', row: 2, shortIcon: 'TS', projectIds: ['dairy-erp'] },
  { id: 'vite', label: 'Vite', column: 'frontend', row: 3, shortIcon: 'Vt', projectIds: ['expense-voucher'] },

  // Languages
  { id: 'java', label: 'Java', column: 'languages', row: 0, shortIcon: 'Jv', projectIds: ['dairy-erp'] },
  { id: 'python', label: 'Python', column: 'languages', row: 1, shortIcon: 'Py', projectIds: ['stockmind-ai'] },
  { id: 'js', label: 'JavaScript', column: 'languages', row: 2, shortIcon: 'JS', projectIds: ['stockmind-ai', 'expense-voucher'] },
  { id: 'sql', label: 'SQL', column: 'languages', row: 3, shortIcon: 'SQ', projectIds: ['expense-voucher', 'stockmind-ai', 'dairy-erp'] },

  // Backend
  { id: 'springboot', label: 'Spring Boot', column: 'backend', row: 0, shortIcon: 'SB', projectIds: ['dairy-erp'] },
  { id: 'node', label: 'Node.js', column: 'backend', row: 1, shortIcon: 'Nd', projectIds: ['expense-voucher'] },
  { id: 'express', label: 'Express.js', column: 'backend', row: 2, shortIcon: 'Ex', projectIds: ['expense-voucher'] },
  { id: 'django', label: 'Django', column: 'backend', row: 3, shortIcon: 'Dj', projectIds: ['stockmind-ai'] },

  // Data & ORM
  { id: 'postgres', label: 'PostgreSQL', column: 'storage', row: 0, shortIcon: 'Pg', projectIds: ['expense-voucher', 'stockmind-ai', 'dairy-erp'] },
  { id: 'prisma', label: 'Prisma ORM', column: 'storage', row: 1, shortIcon: 'Pr', projectIds: ['expense-voucher'] },
  { id: 'mysql', label: 'MySQL', column: 'storage', row: 2, shortIcon: 'My', projectIds: [] },
  { id: 'mongo', label: 'MongoDB', column: 'storage', row: 3, shortIcon: 'Mg', projectIds: [] },

  // Security, Tools & AI
  { id: 'jwt', label: 'JWT & RBAC', column: 'tools', row: 0, shortIcon: 'JW', projectIds: ['expense-voucher', 'stockmind-ai'] },
  { id: 'rest', label: 'REST APIs', column: 'tools', row: 1, shortIcon: 'AP', projectIds: ['expense-voucher', 'stockmind-ai', 'dairy-erp'] },
  { id: 'ml', label: 'Machine Learning', column: 'tools', row: 2, shortIcon: 'ML', projectIds: ['stockmind-ai'] },
  { id: 'genai', label: 'Generative AI', column: 'tools', row: 3, shortIcon: 'AI', projectIds: [] },
];

export const TECH_CONNECTIONS: [string, string][] = [
  ['react', 'js'],
  ['tailwind', 'react'],
  ['vite', 'react'],
  ['ts', 'java'],
  ['ts', 'sql'],
  ['java', 'springboot'],
  ['python', 'django'],
  ['js', 'node'],
  ['js', 'express'],
  ['sql', 'springboot'],
  ['sql', 'django'],
  ['springboot', 'postgres'],
  ['springboot', 'rest'],
  ['node', 'postgres'],
  ['node', 'express'],
  ['express', 'prisma'],
  ['django', 'postgres'],
  ['django', 'ml'],
  ['postgres', 'jwt'],
  ['postgres', 'rest'],
  ['prisma', 'jwt'],
  ['ml', 'genai'],
];

export const EXTRA_TOOLS = [
  'VS Code',
  'IntelliJ IDEA',
  'Git & GitHub',
  'Postman',
  'HTML / CSS',
  'Data Structures',
  'System Design',
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'MIT World Peace University, Pune',
    duration: 'July 2025 – June 2027',
    score: 'Grade: A',
    highlights: [
      'Currently pursuing MCA in Computer Science.',
      'Class Representative (CR).',
      'Winner – Inter-Department Ideathon 2025.',
      'Focus: Software Engineering, DSA, DBMS, OOP, Web Development & AI.',
    ],
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'North Maharashtra University',
    duration: 'June 2022 – May 2025',
    score: 'CGPA: 7.60',
    highlights: [
      'Finalist – Inter-College Hackathon, CMCS College, Nashik (2024).',
      'Participated in community initiatives and organized clean-up drives.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'BCG X GenAI Job Simulation',
    issuer: 'Forage',
    tag: 'Generative AI',
  },
  {
    title: 'AI in Action Job Simulation',
    issuer: 'Forage',
    tag: 'Applied AI',
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    tag: 'Networking',
  },
  {
    title: 'Introduction to Java Spring Framework 101',
    issuer: 'Simplilearn',
    tag: 'Backend',
  },
  {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Forage',
    tag: 'Analytics',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Winner – Inter-Department Ideathon',
    meta: 'MIT-WPU · 2025',
    tag: 'Award',
  },
  {
    title: 'Finalist – Inter-College Hackathon',
    meta: 'CMCS College, Nashik · 2024',
    tag: 'Hackathon',
  },
  {
    title: 'Class Representative (CR)',
    meta: 'MCA · MIT-WPU',
    tag: 'Leadership',
  },
  {
    title: 'Software Engineering Internship',
    meta: 'Kantex Technologies · Completed',
    tag: 'Experience',
  },
];

export interface TimelineEntry {
  id: string;
  category: 'Certification' | 'Achievement';
  title: string;
  subtitle: string;
  tag: string;
  accent: '#2F4BFF' | '#7C3AED';
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  ...ACHIEVEMENTS.map((a, idx) => ({
    id: `ach-${idx}`,
    category: 'Achievement' as const,
    title: a.title,
    subtitle: a.meta,
    tag: a.tag,
    accent: (idx % 2 === 0 ? '#2F4BFF' : '#7C3AED') as '#2F4BFF' | '#7C3AED',
  })),
  ...CERTIFICATIONS.map((c, idx) => ({
    id: `cert-${idx}`,
    category: 'Certification' as const,
    title: c.title,
    subtitle: c.issuer,
    tag: c.tag,
    accent: (idx % 2 === 0 ? '#7C3AED' : '#2F4BFF') as '#2F4BFF' | '#7C3AED',
  })),
];

export const INTERESTS = [
  'Full-Stack Development',
  'Backend Engineering',
  'Data Structures & Algorithms',
  'Artificial Intelligence',
  'Generative AI',
  'Machine Learning',
  'System Design',
  'Cloud Technologies',
];
