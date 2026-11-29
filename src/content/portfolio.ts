import type { MessageKey } from '../i18n/locales';

export const profile = {
  name: 'RATNESHWAR PAL',
  initials: 'RP',
  years: 11,
  productLines: 4,
  city: 'Bengaluru',
  country: 'India',
  email: 'ratneshxc@gmail.com',
  phone: '+91 9161310568',
  linkedin: 'https://linkedin.com/in/ratneshwar-pal-192204a2',
  github: 'https://github.com/ratneshxc/',
};

interface Period {
  start: string;
  end: string | null;
}
interface Work extends Period {
  id: string;
  title: string;
  titleKey?: MessageKey;
  subtitle?: MessageKey;
  category: MessageKey;
  tags: readonly string[];
  achievements: readonly MessageKey[];
  confidential: true;
}

export const work: readonly Work[] = [
  {
    id: 'agentic-assort',
    title: 'AgenticAssort',
    start: '2026-02-01',
    end: null,
    subtitle: 'agentSubtitle',
    category: 'agentCat',
    tags: ['TypeScript', 'Spec Kit', '@designTokens'],
    achievements: ['agentDesc', 'agentRealtime', 'agentFrontend', 'agentWorkflow', 'agentReview'],
    confidential: true,
  },
  {
    id: 'mondaysmart',
    title: 'MondaySmart',
    start: '2023-02-01',
    end: '2026-02-01',
    subtitle: 'mondaySubtitle',
    category: 'mondayCat',
    tags: ['React', '@configDriven', '@architectureTag'],
    achievements: ['mondayDesc', 'mondayPatterns'],
    confidential: true,
  },
  {
    id: 'demo-tool',
    title: 'Demo Tool',
    start: '2022-04-01',
    end: '2023-02-01',
    category: 'demoCat',
    tags: ['React', 'Python', 'Google Sheets'],
    achievements: ['demoDesc', 'demoFilters'],
    confidential: true,
  },
  {
    id: 'paypal',
    title: 'PayPal',
    titleKey: 'paypalTitle',
    start: '2020-07-01',
    end: '2021-11-01',
    category: 'paypalCat',
    tags: ['@templates', '@languages', 'Jenkins'],
    achievements: ['paypal1', 'paypal2'],
    confidential: true,
  },
  {
    id: 'mobile',
    title: 'Neo91 & Antwak Learning',
    start: '2019-09-01',
    end: '2020-07-01',
    category: 'mobileCat',
    tags: ['React Native', 'Node.js', 'PostgreSQL'],
    achievements: ['dsbl1', 'dsbl2'],
    confidential: true,
  },
  {
    id: 'healthcare',
    title: 'ZingUpLife',
    titleKey: 'healthTitle',
    start: '2015-09-01',
    end: '2019-09-01',
    category: 'healthCat',
    tags: ['React Native', 'MongoDB', 'REST APIs'],
    achievements: ['pratian1', 'pratian3'],
    confidential: true,
  },
];

export const testSmart = { title: 'TestSmart', start: '2021-11-01', end: '2022-04-01' };

interface Role extends Period {
  id: string;
  role: MessageKey;
  employer: string;
  achievements: readonly MessageKey[];
  highlights?: readonly string[];
}

export const experience: readonly Role[] = [
  {
    id: 'impact',
    role: 'leadEngineer',
    employer: 'Impact Big Data Analytics Pvt. Ltd.',
    start: '2021-11-01',
    end: null,
    achievements: ['impact1', 'impact2'],
    highlights: ['agentic-assort', 'mondaysmart', 'demo-tool'],
  },
  {
    id: 'accion',
    role: 'seniorEngineer',
    employer: 'Accion Labs (Consulting at PayPal)',
    start: '2020-07-01',
    end: '2021-11-01',
    achievements: ['paypal1', 'paypal2'],
  },
  {
    id: 'dsbl',
    role: 'seniorEngineer',
    employer: 'DSBL Pvt. Ltd.',
    start: '2019-09-01',
    end: '2020-07-01',
    achievements: ['dsbl1', 'dsbl2'],
  },
  {
    id: 'pratian',
    role: 'engineer',
    employer: 'Pratian Technologies',
    start: '2015-09-01',
    end: '2019-09-01',
    achievements: ['pratian1', 'pratian3'],
  },
];

export const education = {
  institution: 'BBDNIIT, Lucknow',
  title: 'B.Tech',
  start: 2011,
  end: 2015,
};

export const skills = [
  {
    title: 'frontend',
    entries: [
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'React Native',
      'Redux',
      'HTML5',
      'CSS3',
      '@frontArch',
      '@cvDesignSystems',
      '@reusable',
      '@configSystems',
      '@accessibility',
      '@frontendTesting',
    ],
  },
  {
    title: 'backend',
    entries: [
      'Node.js',
      'Express',
      'Python',
      'FastAPI',
      'WebSockets',
      'REST APIs',
      '@goIntegration',
      'MongoDB',
      'PostgreSQL',
      'ClickHouse',
      'Firebase Authentication',
    ],
  },
  {
    title: 'agenticSkills',
    entries: [
      'LangGraph',
      '@agentOrchestration',
      'Text-to-SQL',
      'GitHub Spec Kit',
      '@specDriven',
      '@aiCode',
    ],
  },
  {
    title: 'architecture',
    entries: ['Docker', 'Jenkins', 'CI/CD', 'AWX (Ansible)', 'Git'],
  },
  {
    title: 'leadership',
    entries: [
      '@techLead',
      '@reviews',
      '@hiring',
      '@mentoring',
      '@performanceReviews',
      '@careerPlans',
    ],
  },
] as const;
