import type {
  CertificationItem,
  ProjectItem,
  SkillGroup,
  SocialLinks,
  StatMetric,
} from '../types/portfolio';

export const PORTFOLIO_PROFILE = {
  name: 'Abhisri',
  greeting: "Hi, I'm Abhisri",
  tagline: 'Building Intelligent Solutions Through Data & Technology.',
  animatedTitles: [
    'AI Enthusiast',
    'Data Science Student',
    'Aspiring Data Analyst',
    'Python Developer',
  ],
  availabilityText: 'Open to Data Science, AI & Python Developer Internships',
  defaultPortrait: '/src/assets/images/abhisri_profile_portrait_1797255525105.jpg',
  aboutBio:
    "I'm a Computer Science Engineering student passionate about AI, Data Science, Machine Learning, Python and Data Analytics. I enjoy developing projects and exploring emerging technologies.",
  aboutExtended:
    'Currently in my third year of B.Tech in Computer Science (Data Science), I focus on building structured software applications, querying relational databases, and applying foundational machine learning and generative AI concepts to practical workflows.',
  education: {
    institution: "Vignan's Institute of Technology & Management for Women",
    degree: 'B.Tech in Computer Science & Engineering (Data Science)',
    yearOfStudy: 'Third Year Undergraduate',
    graduationYear: 2028,
    cgpa: '9.0',
  },
  location: 'India',
};

export const INITIAL_SOCIAL_LINKS: SocialLinks = {
  email: 'abhisriboddula7@gmail.com',
  github: '', // Editable placeholder: paste your GitHub profile URL here or edit live in the UI
  linkedin: '', // Editable placeholder: paste your LinkedIn profile URL here or edit live in the UI
};

export const FACTUAL_STATS: StatMetric[] = [
  {
    id: 'cgpa',
    value: 9.0,
    decimals: 1,
    label: 'Academic CGPA',
    detail: "Vignan's Institute of Technology",
  },
  {
    id: 'graduation',
    value: 2028,
    decimals: 0,
    label: 'Class of 2028',
    detail: '3rd Year B.Tech CSE (Data Science)',
  },
  {
    id: 'projects',
    value: 3,
    decimals: 0,
    label: 'Featured Projects',
    detail: 'Python, SQLite & Interactive Web',
  },
  {
    id: 'certifications',
    value: 8,
    decimals: 0,
    label: 'Verified Certificates',
    detail: 'NASSCOM, Udemy & Job Simulation',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for application logic, object-oriented systems, and scripting.',
    skills: [
      { name: 'Python', category: 'programming', focus: 'OOP, Desktop Apps & Data Workflows' },
      { name: 'C', category: 'programming', focus: 'Structured Programming & Algorithms' },
      { name: 'Java', category: 'programming', focus: 'Object-Oriented Foundations' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Analytics',
    description: 'Database querying, spreadsheet modeling, and visual analytical reporting.',
    skills: [
      { name: 'SQL', category: 'data', focus: 'Relational Queries & SQLite Persistence' },
      { name: 'Excel', category: 'data', focus: 'Structured Tables & Analytical Formulas' },
      { name: 'Power BI', category: 'data', focus: 'Interactive Dashboards & Visual Insights' },
      { name: 'Data Analysis', category: 'data', focus: 'Exploratory Pattern & Trend Review' },
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    description: 'Applied machine learning principles, image workflows, and modern generative AI.',
    skills: [
      { name: 'Machine Learning', category: 'ai', focus: 'Supervised & Pattern Modeling' },
      { name: 'Generative AI', category: 'ai', focus: 'Foundation Models & Applied Workflows' },
      { name: 'Image Processing', category: 'ai', focus: 'Visual Feature & Pixel Techniques' },
      { name: 'Prompt Engineering', category: 'ai', focus: 'Structured Prompt Design' },
    ],
  },
  {
    id: 'other',
    title: 'Professional Strengths',
    description: 'Collaborative problem-solving habits that translate technical work into impact.',
    skills: [
      { name: 'Problem Solving', category: 'other', focus: 'Breaking Down Complex Workflows' },
      { name: 'Communication', category: 'other', focus: 'Clear Documentation & Presentations' },
      { name: 'Analytical Thinking', category: 'other', focus: 'Evidence-Driven Decision Making' },
    ],
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'abhisri-beauty-retail',
    title: 'Abhisri Beauty Retail Management & Billing System',
    subtitle: 'Desktop Inventory & Automated Invoice Application',
    category: 'Desktop Software · Python',
    year: '2025',
    description:
      'An object-oriented Python desktop management and billing suite built with CustomTkinter, Tkinter, and SQLite for retail inventory tracking and itemized customer invoicing.',
    longDescription:
      'Designed and implemented using clean Object-Oriented Programming principles in Python, this desktop application streamlines daily beauty retail operations. It pairs a modern CustomTkinter and Tkinter graphical interface with a local SQLite database to manage product catalogs, stock levels, customer records, and itemized billing receipts.',
    highlights: [
      'Modular Object-Oriented Python architecture separating UI views, billing calculations, and database access.',
      'CustomTkinter & Tkinter interface structured for fast retail checkout and product lookup.',
      'Persistent SQLite database schema for inventory items, pricing, and transaction records.',
    ],
    technologies: ['Python', 'CustomTkinter', 'Tkinter', 'SQLite', 'OOP'],
    screenshot: '/src/assets/images/project_beauty_retail_1797255525274.jpg',
    githubUrl: '', // Editable placeholder
    liveUrl: '', // Editable placeholder
  },
  {
    id: 'nexora-supermarket-billing',
    title: 'Nexora Super Market Billing System',
    subtitle: 'Retail Point-of-Sale & Billing Management Application',
    category: 'Retail Systems · Billing',
    year: '2025',
    description:
      'A structured retail billing management application focused on rapid item entry, subtotal and tax computation, and clean receipt generation for supermarket counters.',
    longDescription:
      'Built to model high-throughput supermarket checkout workflows, the Nexora Super Market Billing System organizes product SKUs, unit pricing, quantity adjustments, and itemized invoice totals into an intuitive operator interface designed for accuracy and speed.',
    highlights: [
      'Structured itemized cart workflow supporting quick quantity updates and SKU pricing.',
      'Automated subtotal, tax, and final payable calculation with clear tabular formatting.',
      'Designed with clean separation of billing rules and user interface components.',
    ],
    technologies: ['Python', 'SQLite', 'OOP', 'Data Analysis'],
    screenshot: '/src/assets/images/project_nexora_supermarket_1797255525240.jpg',
    githubUrl: '', // Editable placeholder
    liveUrl: '', // Editable placeholder
  },
  {
    id: 'seven-wonders-india',
    title: '7 Wonders of India',
    subtitle: 'Interactive 360-Degree Virtual Tour with Voice Guidance',
    category: 'Interactive Web · Virtual Tour',
    year: '2024',
    description:
      'An interactive 360-degree virtual heritage tour showcasing seven iconic Indian monuments, enriched with synchronized voice guidance for accessible storytelling.',
    longDescription:
      'Combining panoramic interactive exploration with audio narration, 7 Wonders of India lets visitors pan across landmarks and listen to guided commentary about architectural history and cultural significance directly in the browser.',
    highlights: [
      'Interactive 360-degree panoramic viewing experience for exploring monuments.',
      'Integrated voice guidance delivering hands-free historical commentary.',
      'Responsive front-end presentation built for smooth desktop and mobile exploration.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', '360° Virtual Tour', 'Voice Guidance'],
    screenshot: '/src/assets/images/project_wonders_india_1797255525595.jpg',
    githubUrl: '', // Editable placeholder
    liveUrl: '', // Editable placeholder
  },
];

export const INITIAL_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nasscom-ml',
    title: 'Machine Learning',
    issuer: 'NASSCOM Foundation',
    category: 'NASSCOM Foundation',
    focusArea: 'Machine Learning',
    credentialNote: 'Foundational concepts in supervised modeling, evaluation, and data workflows.',
  },
  {
    id: 'nasscom-ip',
    title: 'Image Processing',
    issuer: 'NASSCOM Foundation',
    category: 'NASSCOM Foundation',
    focusArea: 'Image Processing',
    credentialNote: 'Digital image representation, filtering, and visual analysis fundamentals.',
  },
  {
    id: 'nasscom-genai',
    title: 'Generative AI',
    issuer: 'NASSCOM Foundation',
    category: 'NASSCOM Foundation',
    focusArea: 'Generative AI',
    credentialNote: 'Core principles of generative models, prompting, and responsible adoption.',
  },
  {
    id: 'nasscom-ethics',
    title: 'Ethics in AI',
    issuer: 'NASSCOM Foundation',
    category: 'NASSCOM Foundation',
    focusArea: 'AI Ethics',
    credentialNote: 'Fairness, transparency, accountability, and bias awareness in AI systems.',
  },
  {
    id: 'udemy-genai',
    title: 'Generative AI',
    issuer: 'Udemy',
    category: 'Udemy',
    focusArea: 'Generative AI',
    credentialNote: 'Practical exploration of generative architectures and prompt engineering.',
  },
  {
    id: 'udemy-python-krish',
    title: 'Complete Python Course',
    issuer: 'Udemy (Krish Naik)',
    category: 'Udemy',
    focusArea: 'Python',
    credentialNote: 'Comprehensive Python programming covering data structures, OOP, and analytics.',
  },
  {
    id: 'udemy-ai',
    title: 'Artificial Intelligence',
    issuer: 'Udemy',
    category: 'Udemy',
    focusArea: 'Artificial Intelligence',
    credentialNote: 'Core AI search, reasoning, and intelligent agent paradigms.',
  },
  {
    id: 'job-simulation',
    title: 'Job Simulation Certificate',
    issuer: 'Virtual Job Simulation',
    category: 'Job Simulation',
    focusArea: 'Data Analysis',
    credentialNote: 'Applied workplace scenario solving real-world analytical tasks.',
  },
];
