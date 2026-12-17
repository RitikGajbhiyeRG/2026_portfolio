export interface HeroKpi {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  accent: 'lime' | 'sky' | 'coral';
  depth: number;
}

export interface ArchitectureStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  accent?: 'lime' | 'sky' | 'coral';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tag: string;
  accent: 'lime' | 'sky' | 'coral';
  headlineMetric: string;
  summary: string;
  highlights: string[];
  stack: string[];
  architectureFlow: ArchitectureStep[];
  metrics: ProjectMetric[];
  impact: string[];
  artworkType: 'elipse' | 'llamagpt' | 'teaching-ai' | 'churn-ml';
}

export interface ExperienceItem {
  role: string;
  company: string;
  mode: string;
  period: string;
  summary: string;
  deliverables: string[];
  tags: string[];
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  badge: string;
  description: string;
  accent: 'lime' | 'sky' | 'coral';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  accent: 'lime' | 'sky' | 'coral';
  description: string;
  skills: string[];
}

export const IDENTITY = {
  name: 'Ritik Gautam Gajbhiye',
  firstName: 'Ritik',
  middleAndLast: 'Gautam Gajbhiye',
  monogram: 'RG//AI',
  role: 'Computer Science Engineering Student | Data Science, Machine Learning & Generative AI Developer',
  shortRole: 'Data Science, ML & GenAI Engineer',
  location: 'Nagpur, Maharashtra, India',
  locationShort: 'NAGPUR, IN',
  telemetryStatus: 'STATUS: OPEN FOR ROLES // NAGPUR, IN',
  education: {
    degree: 'B.Tech Computer Science & Engineering',
    institution: 'Tulsiramji Gaikwad Patil College of Engineering & Technology',
    graduation: 'Class of 2027',
  },
  bio: 'Computer Science Engineering student passionate about Data Science, Machine Learning, and Generative AI, focused on building practical solutions from real-world data—spanning automated EDA and predictive modeling to large-scale RAG legal search and privacy-first local LLM applications.',
  contact: {
    email: 'ritikgajbhiye99@gmail.com',
    phone: '+91 8007691647',
    phoneHref: 'tel:+918007691647',
    linkedin: 'https://linkedin.com',
  },
} as const;

export const NAV_SECTIONS = [
  { id: 'work', marker: '01', label: 'SELECTED WORK', fullMarker: '01 // SELECTED WORK' },
  { id: 'experience', marker: '02', label: 'EXPERIENCE & LEADERSHIP', fullMarker: '02 // EXPERIENCE & LEADERSHIP' },
  { id: 'skills', marker: '03', label: 'TECH MATRIX', fullMarker: '03 // TECH MATRIX' },
  { id: 'contact', marker: '04', label: 'CONTACT', fullMarker: '04 // CONTACT' },
] as const;

export const HERO_KPIS: HeroKpi[] = [
  {
    id: 'vectors',
    value: '300K+',
    label: 'Vector Embeddings',
    sublabel: 'ChromaDB Semantic Index',
    accent: 'lime',
    depth: 1.25,
  },
  {
    id: 'judgments',
    value: '24,522',
    label: 'SC Judgments',
    sublabel: 'Indian Case Law Corpus',
    accent: 'sky',
    depth: 0.9,
  },
  {
    id: 'local-llm',
    value: '100%',
    label: 'Local LLM Inference',
    sublabel: 'Zero Cloud API Dependency',
    accent: 'coral',
    depth: 1.45,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'elipse',
    index: '01',
    title: 'ELIPSE — AI-Powered Legal Research & Drafting Assistant',
    shortTitle: 'ELIPSE',
    subtitle: 'AI-Powered Legal Research & Drafting Assistant',
    tag: 'RAG & LEGAL NLP',
    accent: 'lime',
    headlineMetric: '24,522 Supreme Court PDFs • 300,000+ Vector Embeddings',
    summary:
      'End-to-end semantic legal search and automated legal document drafting platform tailored for Indian case law.',
    highlights: [
      'Indexed 300,000+ embeddings across 24,522 Indian Supreme Court judgment PDFs using Sentence Transformers and ChromaDB.',
      'Integrated Ollama (Llama 3) for context-grounded case-law answers with traceable legal citations.',
      'Built a Python/Flask + python-docx workflow to generate structured legal drafts from case facts, issues, and jurisdiction.',
    ],
    stack: [
      'Python',
      'Flask',
      'ChromaDB',
      'Sentence Transformers',
      'Ollama (Llama 3)',
      'python-docx',
      'RAG',
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Corpus Ingestion',
        detail: 'Parsed and chunked 24,522 Indian Supreme Court judgment PDFs with metadata preservation.',
      },
      {
        step: '02',
        title: 'Dense Vector Indexing',
        detail: 'Encoded 300,000+ semantic embeddings via Sentence Transformers into persistent ChromaDB collections.',
      },
      {
        step: '03',
        title: 'Grounded RAG Synthesis',
        detail: 'Retrieved top-k precedent passages and prompted local Ollama (Llama 3) for grounded legal analysis.',
      },
      {
        step: '04',
        title: 'Automated DOCX Drafting',
        detail: 'Flask service compiles case facts, issues, and jurisdiction into structured python-docx legal documents.',
      },
    ],
    metrics: [
      { label: 'Indexed Corpus', value: '24,522 PDFs', accent: 'lime' },
      { label: 'Vector Space', value: '300,000+ Embeddings', accent: 'sky' },
      { label: 'Inference Engine', value: 'Ollama / Llama 3', accent: 'coral' },
      { label: 'Document Export', value: 'Structured .docx', accent: 'lime' },
    ],
    impact: [
      'Compresses multi-hour Indian Supreme Court precedent search into sub-second vector retrieval.',
      'Eliminates hallucinated citations by anchoring generation strictly to retrieved judgment excerpts.',
      'Standardizes legal drafting turnaround via schema-driven python-docx templates.',
    ],
    artworkType: 'elipse',
  },
  {
    id: 'llama-gpt',
    index: '02',
    title: 'Llama GPT — Privacy-First Local AI Desktop Application',
    shortTitle: 'Llama GPT',
    subtitle: 'Privacy-First Local AI Desktop Application',
    tag: 'ON-DEVICE LLM SYSTEMS',
    accent: 'sky',
    headlineMetric: '100% Offline Inference • Zero External API Dependency',
    summary:
      'Native desktop AI assistant engineered for private, on-device large language model inference without cloud API latency or data leaks.',
    highlights: [
      'Built local inference pipelines using Python, FastAPI, Ollama, and Llama 3.2.',
      'Engineered low-latency REST API endpoints bridged to an HTML/JavaScript frontend inside a native desktop window via pywebview.',
      'Designed for air-gapped privacy so prompts, documents, and model outputs never leave the local machine.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'Ollama',
      'Llama 3.2',
      'pywebview',
      'JavaScript',
      'HTML/CSS',
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Native Shell Host',
        detail: 'pywebview wraps an HTML/CSS/JavaScript chat workspace in a lightweight native desktop runtime.',
      },
      {
        step: '02',
        title: 'FastAPI Local Bridge',
        detail: 'Asynchronous Python FastAPI server exposes typed REST endpoints over loopback.',
      },
      {
        step: '03',
        title: 'Ollama Runtime Dispatch',
        detail: 'Routes structured prompts and system instructions directly to local Llama 3.2 weights.',
      },
      {
        step: '04',
        title: 'Zero-Egress Delivery',
        detail: 'Streams responses back to the UI with 100% offline execution and zero external telemetry.',
      },
    ],
    metrics: [
      { label: 'Privacy Posture', value: '100% Offline', accent: 'sky' },
      { label: 'Cloud Dependency', value: '0 External APIs', accent: 'lime' },
      { label: 'Local Model', value: 'Llama 3.2', accent: 'coral' },
      { label: 'Desktop Runtime', value: 'FastAPI + pywebview', accent: 'sky' },
    ],
    impact: [
      'Removes per-token API costs and external data exposure for sensitive personal or enterprise workflows.',
      'Delivers a clean native desktop UX without the heavy memory overhead of bloated Electron wrappers.',
      'Demonstrates modular local-first AI architecture capable of swapping Ollama model weights seamlessly.',
    ],
    artworkType: 'llamagpt',
  },
  {
    id: 'teaching-assistant',
    index: '03',
    title: 'AI-Assisted Teaching Assistant — Multimodal Video RAG CLI',
    shortTitle: 'Video RAG CLI',
    subtitle: 'AI-Assisted Teaching Assistant — Multimodal Video RAG',
    tag: 'MULTIMODAL AUDIO & RAG',
    accent: 'coral',
    headlineMetric: 'Whisper Audio Chunking • Natural Language Video Q&A',
    summary:
      'Command-line RAG tool that transcribes video lectures and enables instant, context-aware Q&A over spoken video content.',
    highlights: [
      'Used OpenAI Whisper for audio extraction, accurate speech-to-text transcription, and semantic chunking.',
      'Paired transcript chunks with Llama 3.2 retrieval-augmented generation for fast, grounded knowledge lookup.',
      'Built a fast terminal-first CLI workflow allowing learners to interrogate long-form lecture videos using natural language.',
    ],
    stack: ['Python', 'Whisper', 'Llama 3.2', 'RAG', 'CLI'],
    architectureFlow: [
      {
        step: '01',
        title: 'Audio Extraction',
        detail: 'Strips and normalizes audio streams from lecture video files for high-accuracy ASR processing.',
      },
      {
        step: '02',
        title: 'Whisper Transcription',
        detail: 'OpenAI Whisper transcribes spoken concepts into timestamped segments.',
      },
      {
        step: '03',
        title: 'Semantic Chunking',
        detail: 'Groups spoken segments into coherent topical windows optimized for dense retrieval.',
      },
      {
        step: '04',
        title: 'CLI RAG Q&A Loop',
        detail: 'Llama 3.2 synthesizes direct answers grounded in exact lecture transcript chunks inside the terminal.',
      },
    ],
    metrics: [
      { label: 'ASR Engine', value: 'OpenAI Whisper', accent: 'coral' },
      { label: 'Reasoning Model', value: 'Llama 3.2 RAG', accent: 'lime' },
      { label: 'Modality', value: 'Video → Audio → Text', accent: 'sky' },
      { label: 'Interface', value: 'Developer CLI', accent: 'coral' },
    ],
    impact: [
      'Turns passive multi-hour video lectures into an interactive, searchable study index.',
      'Reduces revision time by surfacing exact lecture explanations in response to natural-language queries.',
      'Runs cleanly in a scriptable Python CLI workflow with zero browser distractions.',
    ],
    artworkType: 'teaching-ai',
  },
  {
    id: 'churn-prediction',
    index: '04',
    title: 'Telecom Customer Churn Prediction & EDA Pipeline',
    shortTitle: 'Telecom Churn ML',
    subtitle: 'Customer Churn Prediction & End-to-End EDA Pipeline',
    tag: 'PREDICTIVE ML & ANALYTICS',
    accent: 'lime',
    headlineMetric: 'End-to-End Feature Engineering & Classification',
    summary:
      'Data-driven churn prediction pipeline built on the IBM Telecom Customer Churn dataset to identify at-risk customers and key retention drivers.',
    highlights: [
      'Executed comprehensive data preprocessing, exploratory data analysis (EDA), and visual pattern discovery across subscriber attributes.',
      'Engineered high-signal behavioral and tenure features to separate retained vs. churning cohorts.',
      'Benchmarked supervised classification models in Scikit-learn to pinpoint primary churn drivers and at-risk segments.',
    ],
    stack: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Google Colab',
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Data Audit & Cleaning',
        detail: 'Handled missing values, type coercions, and categorical encoding on IBM Telecom subscriber records.',
      },
      {
        step: '02',
        title: 'Diagnostic EDA',
        detail: 'Mapped contract types, monthly charges, and tenure distributions with Matplotlib and Seaborn.',
      },
      {
        step: '03',
        title: 'Feature Engineering',
        detail: 'Constructed normalized tenure buckets, service-bundle ratios, and interaction features.',
      },
      {
        step: '04',
        title: 'Model Benchmarking',
        detail: 'Evaluated Scikit-learn classifiers on precision, recall, and churn-risk stratification.',
      },
    ],
    metrics: [
      { label: 'Dataset', value: 'IBM Telecom Churn', accent: 'lime' },
      { label: 'Pipeline Scope', value: 'EDA → Classification', accent: 'sky' },
      { label: 'ML Framework', value: 'Scikit-learn', accent: 'coral' },
      { label: 'Environment', value: 'Python / Colab', accent: 'lime' },
    ],
    impact: [
      'Surfaces actionable retention levers—such as month-to-month contract risk and early-tenure drop-off.',
      'Provides reproducible preprocessing and feature pipelines suitable for operational customer scoring.',
      'Translates raw tabular telemetry into crisp stakeholder-ready visual diagnostics.',
    ],
    artworkType: 'churn-ml',
  },
];

export const EXPERIENCE: ExperienceItem = {
  role: 'Data Science Intern',
  company: 'CodeSoft',
  mode: 'Remote',
  period: 'June 2026 – July 2026',
  summary:
    'Built customer churn classification models, feature engineering pipelines, and EDA visualizations on IBM Telecom data.',
  deliverables: [
    'Designed reproducible Pandas/NumPy data cleaning and categorical encoding workflows.',
    'Produced Seaborn & Matplotlib exploratory diagnostics highlighting key retention drivers.',
    'Trained and evaluated supervised Scikit-learn classification models to flag high-risk telecom subscribers.',
  ],
  tags: ['Python', 'Scikit-learn', 'Pandas', 'EDA', 'Classification', 'IBM Telecom Dataset'],
};

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: 'emulous',
    role: 'General Secretary',
    organization: 'Emulous Forum, CSE Department',
    badge: 'DEPARTMENT LEADERSHIP',
    description:
      'Coordinated department-wide hackathons, technical competitions, and guest sessions across the CSE student community.',
    accent: 'lime',
  },
  {
    id: 'techscripta',
    role: 'Event Organizer',
    organization: 'TechScripta (AiXplore 2K25)',
    badge: 'NATIONAL EVENT',
    description:
      'Organized a national-level technical paper presentation event, managing technical tracks, schedules, and participant operations.',
    accent: 'sky',
  },
  {
    id: 'ieee',
    role: 'IEEE Student Member',
    organization: 'IEEE Student Branch',
    badge: 'TECHNICAL COMMUNITY',
    description:
      'Active contributor to technical workshops, hands-on engineering sessions, and peer knowledge-sharing initiatives.',
    accent: 'coral',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-da',
    title: 'Introduction to Data Analyst',
    issuer: 'IBM',
    domain: 'Data Analytics & BI Foundations',
  },
  {
    id: 'cwh-ds',
    title: 'Data Science Course',
    issuer: 'CodeWithHarry',
    domain: 'Applied Python, ML & Statistics',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    code: 'CAT // 01',
    title: 'Languages',
    accent: 'lime',
    description: 'Core programming, systems logic, querying, and interactive web tooling.',
    skills: ['Python', 'C', 'C++', 'SQL', 'JavaScript'],
  },
  {
    id: 'ds-ml',
    code: 'CAT // 02',
    title: 'Data Science & ML',
    accent: 'sky',
    description: 'End-to-end exploratory analysis, feature engineering, and supervised learning.',
    skills: [
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Exploratory Data Analysis (EDA)',
      'Data Preprocessing',
      'Classification',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    id: 'genai-llm',
    code: 'CAT // 03',
    title: 'Generative AI & LLMs',
    accent: 'coral',
    description: 'Dense vector retrieval, audio transcription, local model orchestration, and RAG.',
    skills: [
      'Gemini API',
      'Llama 3.2',
      'Whisper',
      'Retrieval-Augmented Generation (RAG)',
      'ChromaDB',
      'Sentence Transformers',
      'Ollama',
    ],
  },
  {
    id: 'backend-tools',
    code: 'CAT // 04',
    title: 'Backend, DB & Tools',
    accent: 'lime',
    description: 'Production API bridges, relational storage, version control, and notebook workflows.',
    skills: [
      'FastAPI',
      'Flask',
      'MySQL',
      'Git',
      'Google Colab',
      'Jupyter Notebook',
      'Anaconda',
      'VS Code',
    ],
  },
];

export const MARQUEE_ROW_ONE = [
  'PYTHON',
  'LLAMA 3.2',
  'CHROMADB',
  'SENTENCE TRANSFORMERS',
  'RAG PIPELINES',
  'OLLAMA',
  'WHISPER',
  'GEMINI API',
  'SCIKIT-LEARN',
  'FASTAPI',
];

export const MARQUEE_ROW_TWO = [
  'PANDAS',
  'NUMPY',
  'FLASK',
  'MYSQL',
  'EDA & FEATURE ENGINEERING',
  'CLASSIFICATION',
  'MATPLOTLIB',
  'SEABORN',
  'C / C++',
  'SQL',
  'JAVASCRIPT',
  'GIT',
];
