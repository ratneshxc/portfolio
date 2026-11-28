import type { MessageKey } from '../i18n/locales';

export const profile = {
  name: 'Ratneshwar Pal',
  initials: 'RP',
  city: 'Bengaluru',
  country: 'India',
  email: 'ratneshxc@gmail.com',
  phone: '+91 9161310568',
  linkedin: 'https://www.linkedin.com/in/ratneshwar-pal-192204a2',
  years: 11,
  team: 7,
  peak: 12,
  onboarding: '3–4',
  onboardingTarget: 1,
  deliveryWeeks: 5,
  deliveryDays: '10–12',
};

interface Period {
  start: string;
  end: string | null;
}
interface Work extends Period {
  id: string;
  title: string;
  titleKey?: MessageKey;
  category: MessageKey;
  description: MessageKey;
  short?: MessageKey;
  tags: readonly string[];
  confidential: true;
}

export const work: readonly Work[] = [
  {
    id: 'agentic-assort',
    title: 'AgenticAssort',
    start: '2026-02-01',
    end: null,
    category: 'agentCat',
    description: 'agentDesc',
    short: 'agentShort',
    tags: ['TypeScript', 'Spec Kit', '@designTokens'],
    confidential: true,
  },
  {
    id: 'mondaysmart',
    title: 'MondaySmart',
    start: '2023-02-01',
    end: '2026-02-01',
    category: 'mondayCat',
    description: 'mondayDesc',
    short: 'mondayShort',
    tags: ['React', '@configDriven', '@architectureTag'],
    confidential: true,
  },
  {
    id: 'demo-tool',
    title: 'Demo Tool',
    start: '2022-04-01',
    end: '2023-02-01',
    category: 'demoCat',
    description: 'demoDesc',
    short: 'demoShort',
    tags: ['React', 'Python', 'Google Sheets'],
    confidential: true,
  },
  {
    id: 'paypal',
    title: 'PayPal',
    titleKey: 'paypalTitle',
    start: '2020-07-01',
    end: '2021-11-01',
    category: 'paypalCat',
    description: 'paypalDesc',
    tags: ['@templates', '@languages', 'Jenkins'],
    confidential: true,
  },
  {
    id: 'mobile',
    title: 'Neo91 & Antwak Learning',
    start: '2019-09-01',
    end: '2020-07-01',
    category: 'mobileCat',
    description: 'mobileDesc',
    tags: ['React Native', 'Node.js', 'PostgreSQL'],
    confidential: true,
  },
  {
    id: 'healthcare',
    title: 'ZingUpLife',
    titleKey: 'healthTitle',
    start: '2015-09-01',
    end: '2019-09-01',
    category: 'healthCat',
    description: 'healthDesc',
    tags: ['React Native', 'MongoDB', 'REST APIs', '@microservices'],
    confidential: true,
  },
];

interface Role extends Period {
  id: string;
  role: MessageKey;
  employer: string;
  city?: string;
  achievements: readonly MessageKey[];
  highlights?: readonly string[];
  tags: readonly string[];
}

export const experience: readonly Role[] = [
  {
    id: 'impact',
    role: 'leadEngineer',
    employer: 'Impact Big Data Analytics Pvt. Ltd.',
    city: profile.city,
    start: '2021-11-01',
    end: null,
    achievements: ['impact1', 'impact2'],
    highlights: ['agentic-assort', 'mondaysmart', 'demo-tool'],
    tags: ['React', 'TypeScript', 'Node.js', 'Redux', 'Python'],
  },
  {
    id: 'accion',
    role: 'seniorEngineer',
    employer: 'Accion Labs (Consulting at PayPal)',
    start: '2020-07-01',
    end: '2021-11-01',
    achievements: ['paypal1', 'paypal2'],
    tags: ['Jenkins', 'AWX (Ansible)', 'i18n'],
  },
  {
    id: 'dsbl',
    role: 'seniorEngineer',
    employer: 'DSBL Pvt. Ltd.',
    start: '2019-09-01',
    end: '2020-07-01',
    achievements: ['dsbl1', 'dsbl2'],
    tags: ['React Native', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'pratian',
    role: 'engineer',
    employer: 'Pratian Technologies',
    start: '2015-09-01',
    end: '2019-09-01',
    achievements: ['pratian1', 'pratian2', 'pratian3'],
    tags: ['React Native', 'Express', 'MongoDB', '@microservices'],
  },
];

export const testSmart = { title: 'TestSmart', start: '2021-11-01', end: '2022-04-01' };
export const education = {
  institution: 'BBDNIIT, Lucknow',
  title: 'B.Tech',
  start: 2011,
  end: 2015,
};

export const skills = [
  {
    title: 'frontend',
    entries: ['React', 'TypeScript', 'JavaScript (ES6+)', 'React Native', 'Redux', 'HTML5', 'CSS3'],
  },
  {
    title: 'backend',
    entries: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'PostgreSQL', 'Python (Demo Tool)'],
  },
  {
    title: 'architecture',
    entries: [
      '@frontArch',
      '@configSystems',
      '@microservices',
      '@microfrontends',
      '@reusable',
      'Docker',
      'Jenkins',
      'CI/CD',
      'AWX (Ansible)',
      'Git',
    ],
  },
  {
    title: 'leadership',
    entries: [
      '@techLead',
      '@hiring',
      '@mentoring',
      '@reviews',
      'GitHub Spec Kit',
      '@specDriven',
      '@aiCode',
    ],
  },
] as const;
