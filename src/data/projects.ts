export const profile = {
  name: 'Rudra Gahlot',
  role: 'AI Product Builder',
  subtitle: 'AI Product Builder · Full-Stack Software Engineer · Backend Developer',
  location: 'New Delhi, IN',
  availability: 'Open to AI Product Builder roles',
  email: 'rudragahlot111@gmail.com',
  phone: '+91-9310762170',
  phoneHref: 'tel:+919310762170',
  resumeUrl: '/Rudra%20Gahlot.pdf',
  summary:
    'AI Product Builder with experience in Generative AI and full-stack development, focused on building AI-powered solutions for real-world user problems — orchestrating AI agents to write code while leading planning, code review, and testing.',
  links: {
    github: 'https://github.com/RudraaGahlot',
    linkedin: 'https://www.linkedin.com/in/rudragahlot/',
  },
};

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Software Engineer Intern',
    company: 'PearSystem',
    location: 'Noida, India',
    period: 'Oct 2025 – Dec 2025',
    summary:
      'Shipped core product flows across onboarding, real-time messaging, and bookings while owning a full-stack project end to end.',
    highlights: [
      'Helped redesign the authentication flow, simplifying sign-in and account access so user onboarding became easier and faster for new users.',
      'Built a real-time chat feature letting multiple users and hosts exchange messages instantly without refreshing the page.',
      'Developed the booking system and payment checkout, connecting the user journey from choosing a booking to completing payment.',
      'Built a separate project end to end, taking ownership of the user interface, backend logic, and database integration.',
      'Orchestrated AI agents to write code while handling planning, code review, and testing, building with Next.js, React, TypeScript, Node.js, and PostgreSQL.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AI Agents'],
  },
];

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export const education: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Manipal University Jaipur',
    location: 'Jaipur, India',
    period: '2025 – 2027',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Guru Gobind Singh Indraprastha University',
    location: 'New Delhi, India',
    period: '2021 – 2024',
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  aiWorkflow: string[];
  productDecisions: string[];
  highlights: string[];
  stack: string[];
  coreAi: string;
  role: string;
  githubUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'elev-ai',
    index: '01',
    title: 'Elev-AI',
    subtitle: 'AI career platform & automated industry intelligence',
    category: 'AI Career Platform',
    summary:
      'An AI career platform that helps job seekers create resumes and cover letters and explore job insights from one place, powered by the OpenAI API.',
    problem:
      'Job seekers juggle disconnected tools for resumes, tailored cover letters, interview preparation, and shifting market insights — relying on static templates that quickly fall out of date.',
    solution:
      'Unified career workflows inside one authenticated workspace where users generate tailored documents and track automatically refreshed industry insights using OpenAI API and Inngest.',
    aiWorkflow: [
      'Uses the OpenAI API to generate tailored resumes and cover letters from structured user profiles and career goals.',
      'Automates weekly industry intelligence updates with Inngest scheduled jobs so insights stay fresh without blocking user sessions.',
      'Persists drafts and profile data in PostgreSQL via Prisma with Clerk session-based access control.',
    ],
    productDecisions: [
      'Moved recurring industry updates to asynchronous weekly workflows to keep the user experience fast and predictable.',
      'Secured user accounts with Google OAuth and session-based access control via Clerk for low-friction onboarding.',
      'Organized features into focused career tools (resume, cover letter, job insights) instead of a generic blank chat interface.',
    ],
    highlights: [
      'Resume & cover letter builder powered by the OpenAI API',
      'Weekly automated industry intelligence updates via Inngest',
      'Google OAuth & session-based access control with Clerk',
      'Full-stack architecture with Next.js, React, PostgreSQL & Prisma',
    ],
    stack: ['Next.js', 'React', 'PostgreSQL', 'Prisma', 'Clerk', 'OpenAI API', 'Inngest'],
    coreAi: 'OpenAI API + Inngest',
    role: 'AI Product Builder & Full-Stack Engineer',
    githubUrl: 'https://github.com/RudraaGahlot/elev-ai',
  },
  {
    id: 'fintrack',
    index: '02',
    title: 'FinTrack',
    subtitle: 'AI personal finance app with receipt scanning & analytics',
    category: 'AI Fintech App',
    summary:
      'A personal finance app that reduces manual expense entry with AI receipt scanning and pairs spending analytics with smart insights for better financial decisions.',
    problem:
      'Personal expense tracking breaks down when logging receipts manually is tedious and plain transaction tables fail to show users where their money actually goes.',
    solution:
      'Built a TypeScript Next.js finance dashboard that captures transaction details directly from uploaded receipts and turns raw spending history into visual analytics and actionable insights.',
    aiWorkflow: [
      'Uses AI APIs to extract structured expense details directly from uploaded receipts, cutting manual entry friction.',
      'Transforms categorized transaction history into smart spending insights paired with clear visual analytics.',
      'Stores multi-account financial records securely in PostgreSQL via TypeScript server logic.',
    ],
    productDecisions: [
      'Focused the core flow on fast capture (upload receipt → review extracted data) rather than forcing manual form entry.',
      'Prioritized scannable spending analytics over text-heavy walls so patterns stand out immediately on desktop and mobile.',
      'Built with TypeScript across the stack for safer financial data handling and faster iteration.',
    ],
    highlights: [
      'AI receipt scanning capturing details directly from uploads',
      'Interactive spending analytics and smart financial insights',
      'End-to-end TypeScript, Next.js & PostgreSQL implementation',
      'Built to reduce manual expense tracking friction',
    ],
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'AI APIs'],
    coreAi: 'AI Receipt Scanning & Insights',
    role: 'AI Product Builder & Full-Stack Engineer',
    githubUrl: 'https://github.com/RudraaGahlot/fintrack',
  },
  {
    id: 'prepnest',
    index: '03',
    title: 'AI Interview Mocker',
    subtitle: 'PrepNest · Gen-AI interview practice with instant feedback',
    category: 'Gen-AI EdTech',
    summary:
      'A Gen-AI interview practice tool that gives candidates instant, personalized feedback and suggests concrete strategies to improve their answers.',
    problem:
      'Practicing for interviews solo gives candidates no realistic evaluation loop or specific guidance on how to sharpen weak responses before the real conversation.',
    solution:
      'Created a guided mock interview platform with personalized AI feedback, improvement strategies, secure authentication, and Stripe payment integration ready for paid access.',
    aiWorkflow: [
      'Uses Generative AI to evaluate interview answers and return instant, personalized feedback with concrete improvement strategies.',
      'Stores practice sessions and history in MySQL via Prisma so candidates can track progress over repeated runs.',
      'Connects secure authentication with Stripe payments to gate and support paid user tiers.',
    ],
    productDecisions: [
      'Structured the experience as a repeatable practice loop (answer → instant feedback → refine strategy) to keep sessions actionable.',
      'Integrated Stripe payments early alongside auth so the product is structured for real SaaS monetization.',
      'Kept the React UI focused and minimal so candidates concentrate on practicing answers without clutter.',
    ],
    highlights: [
      'Instant, personalized Gen-AI interview feedback',
      'Actionable answer improvement strategies per session',
      'Secure authentication and Stripe payments for paid access',
      'Built with React, Prisma, MySQL, and Gen-AI',
    ],
    stack: ['React', 'Prisma', 'MySQL', 'Stripe', 'Gen-AI'],
    coreAi: 'Gen-AI Personalized Feedback',
    role: 'AI Product Builder & Full-Stack Engineer',
  },
];

export interface CapabilityPillar {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

export const capabilities: CapabilityPillar[] = [
  {
    index: '01',
    title: 'AI & Agentic Workflows',
    description:
      'Designing practical AI workflows, prompt pipelines, and multi-step agent orchestration across planning, building, testing, and code review.',
    tools: ['Generative AI', 'LLM Integration', 'AI Agent Orchestration', 'Agentic Workflows', 'Prompt Engineering', 'OpenAI API', 'Inngest'],
  },
  {
    index: '02',
    title: 'Product & Frontend',
    description:
      'Turning ambiguous ideas into responsive, user-friendly product flows — from onboarding and real-time chat to booking and checkout experiences.',
    tools: ['Next.js', 'React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    index: '03',
    title: 'Backend, Data & Shipping',
    description:
      'Owning APIs, relational data modeling, authentication, payments, containers, and automated pipelines from prototype to production.',
    tools: ['Node.js', 'Express.js', 'FastAPI', 'Django', 'Python', 'Go', 'PostgreSQL', 'MySQL', 'Prisma ORM', 'Docker', 'GCP', 'CI/CD'],
  },
  {
    index: '04',
    title: 'Testing, QA & Reliability',
    description:
      'Validating APIs, edge cases, and end-to-end user journeys so AI-assisted and full-stack software stays dependable in production.',
    tools: ['REST API Testing', 'Postman', 'Jest', 'Playwright', 'Test Case Design', 'Edge-Case Testing'],
  },
];

export const coreStrengths = [
  'Product Development',
  'Problem Solving',
  'System Integration',
  'Database Management',
  'System Design',
];

export const languages = [
  'Python',
  'TypeScript',
  'JavaScript',
  'Go',
  'SQL',
  'HTML/CSS',
];

export interface LeadershipItem {
  label: string;
  title: string;
  org: string;
  detail: string;
}

export const leadershipItems: LeadershipItem[] = [
  {
    label: 'Certification',
    title: 'EA Software Engineering Virtual Program',
    org: 'Electronic Arts · Forage',
    detail:
      'Designed C++ system structures, optimized data workflows, and proposed feature improvements.',
  },
  {
    label: 'Leadership',
    title: 'Tech-O-Fun — Technical Fest Organizer',
    org: 'College Technical Fest',
    detail:
      'Led technical event operations, managing 40+ systems and 150+ participants.',
  },
];
