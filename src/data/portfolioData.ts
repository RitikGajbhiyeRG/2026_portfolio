export type ProjectVisualType = 'elipse' | 'llamagpt' | 'teaching-ai' | 'churn-ml';

export interface ArchitectureStage {
  stage: string;
  title: string;
  detail: string;
  tech: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
  note: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tag: string;
  headlineMetric: string;
  summary: string;
  highlights: string;
  stack: string[];
  visualType: ProjectVisualType;
  accent: 'lime' | 'cyan';
  telemetryCode: string;
  architectureFlow: ArchitectureStage[];
  keyMetrics: ProjectMetric[];
  impact: string[];
}

export interface TelemetryCardData {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  accent: 'lime' | 'cyan';
  coordinate: string;
  depth: number;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  deliverables: string[];
  statusCode: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  index: string;
  description: string;
  tag: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  code: string;
}

export interface SkillCategory {
  index: string;
  title: string;
  subtitle: string;
  accent: 'lime' | 'cyan';
  items: string[];
}

export interface NavSection {
  id: string;
  index: string;
  label: string;
  fullMarker: string;
}

export const PORTFOLIO_IDENTITY = {
  name: 'Ritik Gautam Gajbhiye',
  monogram: 'RG // LAB',
  role: 'Computer Science Engineering Student | Data Science, Machine Learning & Generative AI Developer',
  location: 'Nagpur, Maharashtra, India',
  education:
    'B.Tech CSE, Tulsiramji Gaikwad Patil College of Engineering & Technology — Class of 2027',
  shortEducation: 'B.Tech CSE • TGPCET Nagpur • Class of 2027',
  coordinates: 'LAT: 21.14° N // LON: 79.08° E // NAGPUR, IN',
  bio: 'Computer Science Engineering student passionate about Data Science, Machine Learning, and Generative AI, focused on building practical solutions from real-world data—spanning automated EDA and predictive modeling to large-scale RAG legal search and privacy-first local LLM applications.',
  contact: {
    email: 'ritikgajbhiye99@gmail.com',
    phone: '+91 8007691647',
    phoneHref: 'tel:+918007691647',
    linkedin: 'https://linkedin.com',
  },
} as const;

export const NAV_SECTIONS: NavSection[] = [
  { id: 'work', index: '01', label: 'SELECTED WORK', fullMarker: '01 // SELECTED WORK' },
  {
    id: 'experience',
    index: '02',
    label: 'EXPERIENCE & LEADERSHIP',
    fullMarker: '02 // EXPERIENCE & LEADERSHIP',
  },
  { id: 'skills', index: '03', label: 'TECH MATRIX', fullMarker: '03 // TECH MATRIX' },
  { id: 'contact', index: '04', label: 'CONTACT', fullMarker: '04 // CONTACT' },
];

export const HERO_TELEMETRY_CARDS: TelemetryCardData[] = [
  {
    id: 'vectors',
    label: 'VECTOR INDEX',
    value: '300K+ Vector Embeddings',
    sublabel: 'ChromaDB + Sentence Transformers',
    accent: 'lime',
    coordinate: 'VEC.01 // 768-DIM',
    depth: 1.25,
  },
  {
    id: 'corpus',
    label: 'LEGAL CORPUS',
    value: '24,522 SC Judgments',
    sublabel: 'Indian Supreme Court PDF Pipeline',
    accent: 'cyan',
    coordinate: 'RAG.02 // CASE LAW',
    depth: 1.65,
  },
  {
    id: 'llm',
    label: 'EDGE RUNTIME',
    value: 'Local LLM Inference',
    sublabel: 'Ollama • Llama 3 & 3.2 Offline',
    accent: 'lime',
    coordinate: 'SYS.03 // ZERO-CLOUD',
    depth: 0.95,
  },
];

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'elipse',
    index: '01',
    title: 'ELIPSE — AI-Powered Legal Research & Drafting Assistant',
    shortTitle: 'ELIPSE',
    tag: 'RAG & Legal NLP',
    headlineMetric: '24,522 Supreme Court PDFs • 300,000+ Vector Embeddings',
    summary:
      'End-to-end semantic legal search and automated legal document drafting platform tailored for Indian case law.',
    highlights:
      'Indexed 300,000+ embeddings across 24,522 Indian Supreme Court judgment PDFs using Sentence Transformers and ChromaDB; integrated Ollama (Llama 3) for context-grounded case-law answers and built a Python/Flask + python-docx workflow to generate structured legal drafts from case facts, issues, and jurisdiction.',
    stack: [
      'Python',
      'Flask',
      'ChromaDB',
      'Sentence Transformers',
      'Ollama (Llama 3)',
      'python-docx',
      'RAG',
    ],
    visualType: 'elipse',
    accent: 'lime',
    telemetryCode: 'PRJ.01 // LEGAL-RAG-ENGINE',
    architectureFlow: [
      {
        stage: '01',
        title: 'Corpus Ingestion & PDF Parsing',
        detail: 'Extracted, cleaned, and segmented 24,522 Indian Supreme Court judgment PDFs into semantically coherent legal passages.',
        tech: 'Python • Chunking Pipeline',
      },
      {
        stage: '02',
        title: 'Dense Vector Indexing',
        detail: 'Encoded 300,000+ contextual legal chunks into vector embeddings persisted inside ChromaDB for sub-second cosine retrieval.',
        tech: 'Sentence Transformers • ChromaDB',
      },
      {
        stage: '03',
        title: 'Grounded Case-Law Reasoning',
        detail: 'Injected top-K retrieved precedent passages into local Ollama (Llama 3) prompts for hallucination-resistant legal answers.',
        tech: 'Ollama (Llama 3) • RAG',
      },
      {
        stage: '04',
        title: 'Structured Draft Synthesis',
        detail: 'Generated formatted court-ready DOCX drafts from structured case facts, legal issues, and jurisdiction parameters.',
        tech: 'Flask • python-docx',
      },
    ],
    keyMetrics: [
      { value: '24,522', label: 'Judgment PDFs', note: 'Indian Supreme Court corpus' },
      { value: '300,000+', label: 'Vector Embeddings', note: 'Indexed in ChromaDB' },
      { value: '100%', label: 'Context-Grounded', note: 'Precedent-backed RAG answers' },
      { value: 'DOCX', label: 'Auto-Draft Export', note: 'Facts, issues & jurisdiction' },
    ],
    impact: [
      'Compressed multi-hour precedent lookup across tens of thousands of Supreme Court rulings into interactive semantic retrieval.',
      'Eliminated cloud data exposure for sensitive client briefs by running Llama 3 inference locally via Ollama.',
      'Unified case-law research and automated document generation inside one cohesive Python/Flask workflow.',
    ],
  },
  {
    id: 'llama-gpt',
    index: '02',
    title: 'Llama GPT — Privacy-First Local AI Desktop Application',
    shortTitle: 'Llama GPT',
    tag: 'On-Device LLM Systems',
    headlineMetric: '100% Offline Inference • Zero External API Dependency',
    summary:
      'Native desktop AI assistant engineered for private, on-device large language model inference without cloud API latency or data leaks.',
    highlights:
      'Built local inference pipelines using Python, FastAPI, Ollama, and Llama 3.2; engineered REST API endpoints bridged to an HTML/JavaScript frontend inside a native desktop window via pywebview.',
    stack: ['Python', 'FastAPI', 'Ollama', 'Llama 3.2', 'pywebview', 'JavaScript', 'HTML/CSS'],
    visualType: 'llamagpt',
    accent: 'cyan',
    telemetryCode: 'PRJ.02 // LOCAL-LLM-SHELL',
    architectureFlow: [
      {
        stage: '01',
        title: 'Native Desktop Window Shell',
        detail: 'Wrapped a responsive HTML/CSS/JavaScript chat workspace in an OS-native desktop container using pywebview without Electron bloat.',
        tech: 'pywebview • HTML/CSS • JS',
      },
      {
        stage: '02',
        title: 'Async Local REST Gateway',
        detail: 'Engineered lightweight FastAPI endpoints to orchestrate prompts, session context, and local model configuration.',
        tech: 'Python • FastAPI',
      },
      {
        stage: '03',
        title: 'On-Device Model Runtime',
        detail: 'Connected FastAPI directly to local Ollama daemon executing quantized Llama 3.2 weights entirely on host hardware.',
        tech: 'Ollama • Llama 3.2',
      },
      {
        stage: '04',
        title: 'Zero-Telemetry Response Loop',
        detail: 'Delivered deterministic, private assistant replies with zero external network calls, API keys, or cloud subscription costs.',
        tech: 'Air-Gapped Local Pipeline',
      },
    ],
    keyMetrics: [
      { value: '100%', label: 'Offline Execution', note: 'Zero external cloud calls' },
      { value: '0', label: 'External API Keys', note: 'Self-contained local runtime' },
      { value: 'Llama 3.2', label: 'Inference Model', note: 'Served locally via Ollama' },
      { value: 'Native', label: 'Desktop Runtime', note: 'pywebview + FastAPI bridge' },
    ],
    impact: [
      'Enabled completely private AI workflows for code, notes, and sensitive documents with zero third-party telemetry.',
      'Bridged Python ML tooling and a crisp native desktop UX without heavyweight browser runtime overhead.',
      'Provided an extensible local API layer ready to swap or benchmark any Ollama-compatible open-weights model.',
    ],
  },
  {
    id: 'teaching-assistant',
    index: '03',
    title: 'AI-Assisted Teaching Assistant — Multimodal Video RAG CLI',
    shortTitle: 'Video RAG CLI',
    tag: 'Multimodal Audio & RAG',
    headlineMetric: 'Whisper Audio Chunking • Natural Language Video Q&A',
    summary:
      'Command-line RAG tool that transcribes video lectures and enables instant, context-aware Q&A over spoken video content.',
    highlights:
      'Used OpenAI Whisper for audio extraction, transcription, and semantic chunking paired with Llama 3.2 retrieval-augmented generation for fast knowledge lookup.',
    stack: ['Python', 'Whisper', 'Llama 3.2', 'RAG', 'CLI'],
    visualType: 'teaching-ai',
    accent: 'lime',
    telemetryCode: 'PRJ.03 // AUDIO-VIDEO-RAG',
    architectureFlow: [
      {
        stage: '01',
        title: 'Lecture Audio Extraction',
        detail: 'Ingested raw lecture videos via CLI and isolated clean spoken audio tracks for high-accuracy speech recognition.',
        tech: 'Python • CLI Pipeline',
      },
      {
        stage: '02',
        title: 'Whisper Transcription & Chunking',
        detail: 'Transcribed spoken explanations using OpenAI Whisper and split transcripts into semantically cohesive knowledge windows.',
        tech: 'OpenAI Whisper',
      },
      {
        stage: '03',
        title: 'Semantic Passage Retrieval',
        detail: 'Matched natural-language student questions against indexed transcript segments to surface exact lecture context.',
        tech: 'RAG Retrieval Engine',
      },
      {
        stage: '04',
        title: 'Local Tutor Synthesis',
        detail: 'Generated concise, grounded explanations via Llama 3.2 directly inside the terminal for rapid exam revision.',
        tech: 'Llama 3.2 • Terminal Q&A',
      },
    ],
    keyMetrics: [
      { value: 'Whisper', label: 'Speech Engine', note: 'Automated lecture transcription' },
      { value: 'Chunked', label: 'Semantic Index', note: 'Context-preserving windows' },
      { value: 'Llama 3.2', label: 'Reasoning Core', note: 'Grounded Q&A synthesis' },
      { value: 'CLI', label: 'Developer UX', note: 'Fast zero-friction lookup' },
    ],
    impact: [
      'Transformed long-form recorded lectures into instantly searchable, conversational study companions.',
      'Eliminated manual scrubbing through hour-long recordings when reviewing complex computer science topics.',
      'Demonstrated modular multimodal ingestion combining speech-to-text with local retrieval-augmented generation.',
    ],
  },
  {
    id: 'telecom-churn',
    index: '04',
    title: 'Telecom Customer Churn Prediction & EDA Pipeline',
    shortTitle: 'Churn ML Pipeline',
    tag: 'Predictive ML & Analytics',
    headlineMetric: 'End-to-End Feature Engineering & Classification',
    summary:
      'Data-driven churn prediction pipeline built on the IBM Telecom Customer Churn dataset to identify at-risk customers and key retention drivers.',
    highlights:
      'Executed comprehensive data preprocessing, exploratory data analysis (EDA), visual pattern discovery, feature engineering, and supervised classification benchmarking.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Google Colab'],
    visualType: 'churn-ml',
    accent: 'cyan',
    telemetryCode: 'PRJ.04 // CHURN-CLASSIFIER',
    architectureFlow: [
      {
        stage: '01',
        title: 'Data Cleaning & Preprocessing',
        detail: 'Handled missing values, coerced billing datatypes, encoded categorical telecom plans, and normalized numerical distributions.',
        tech: 'Pandas • NumPy',
      },
      {
        stage: '02',
        title: 'Exploratory Data Analysis',
        detail: 'Uncovered churn correlations across tenure, contract structures, payment methods, and monthly charge segments.',
        tech: 'Matplotlib • Seaborn',
      },
      {
        stage: '03',
        title: 'Feature Engineering',
        detail: 'Crafted discriminative customer tenure and service-bundle indicators to sharpen classifier separability.',
        tech: 'Scikit-learn • Feature Eng.',
      },
      {
        stage: '04',
        title: 'Classification Benchmarking',
        detail: 'Trained, validated, and benchmarked supervised classification models to flag high-risk churn cohorts accurately.',
        tech: 'Scikit-learn • Google Colab',
      },
    ],
    keyMetrics: [
      { value: 'IBM', label: 'Benchmark Dataset', note: 'Telecom Customer Churn' },
      { value: 'Full EDA', label: 'Visual Discovery', note: 'Retention driver attribution' },
      { value: 'Multi-Model', label: 'Benchmarking', note: 'Supervised classifiers' },
      { value: 'End-to-End', label: 'ML Pipeline', note: 'Raw CSV to predictions' },
    ],
    impact: [
      'Surfaced actionable business drivers—such as month-to-month contracts and early tenure drop-off—behind customer attrition.',
      'Delivered reproducible preprocessing and visual diagnostic notebooks ready for rapid iteration in Google Colab.',
      'Built during Data Science Internship work to translate raw telecom logs into measurable retention intelligence.',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: 'Data Science Intern',
    organization: 'CodeSoft',
    location: 'Remote',
    period: 'June 2026 – July 2026',
    summary:
      'Built customer churn classification models, feature engineering pipelines, and EDA visualizations on IBM Telecom data.',
    deliverables: [
      'Customer Churn Classification Models',
      'Feature Engineering Pipelines',
      'EDA Visualizations',
      'IBM Telecom Dataset',
    ],
    statusCode: 'EXP.01 // INTERNSHIP',
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    index: '01',
    role: 'General Secretary',
    organization: 'Emulous Forum, CSE Department',
    description:
      'Coordinated department-wide hackathons, technical competitions, and guest sessions.',
    tag: 'DEPARTMENT LEADERSHIP',
  },
  {
    index: '02',
    role: 'Event Organizer',
    organization: 'TechScripta (AiXplore 2K25)',
    description: 'Organized a national-level technical paper presentation event.',
    tag: 'NATIONAL TECHNICAL EVENT',
  },
  {
    index: '03',
    role: 'IEEE Student Member',
    organization: 'IEEE Student Branch',
    description:
      'Active contributor to technical workshops and peer knowledge-sharing initiatives.',
    tag: 'TECHNICAL COMMUNITY',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Introduction to Data Analyst',
    issuer: 'IBM',
    code: 'CERT.01 // ANALYTICS',
  },
  {
    title: 'Data Science Course',
    issuer: 'CodeWithHarry',
    code: 'CERT.02 // DATA SCIENCE',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: '01',
    title: 'Languages',
    subtitle: 'CORE COMPUTATION & SCRIPTING',
    accent: 'lime',
    items: ['Python', 'C', 'C++', 'SQL', 'JavaScript'],
  },
  {
    index: '02',
    title: 'Data Science & ML',
    subtitle: 'MODELING, EDA & ANALYTICS',
    accent: 'cyan',
    items: [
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
    index: '03',
    title: 'Generative AI & LLMs',
    subtitle: 'RAG, EMBEDDINGS & LOCAL INFERENCE',
    accent: 'lime',
    items: [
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
    index: '04',
    title: 'Backend, DB & Tools',
    subtitle: 'APIS, STORAGE & WORKFLOW',
    accent: 'cyan',
    items: [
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
  'Python',
  'Retrieval-Augmented Generation (RAG)',
  'ChromaDB',
  'Ollama',
  'Llama 3.2',
  'Sentence Transformers',
  'Whisper',
  'Gemini API',
  'FastAPI',
  'Flask',
];

export const MARQUEE_ROW_TWO = [
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'Exploratory Data Analysis (EDA)',
  'Classification',
  'Matplotlib',
  'Seaborn',
  'SQL',
  'MySQL',
  'C++',
  'JavaScript',
  'Git',
];
