export type GoogleColorKey = 'blue' | 'red' | 'yellow' | 'green'

export interface GoogleColorToken {
  key: GoogleColorKey
  hex: string
  softBg: string
  border: string
  label: string
}

export const GOOGLE_PALETTE: Record<GoogleColorKey, GoogleColorToken> = {
  blue: {
    key: 'blue',
    hex: '#4285F4',
    softBg: 'rgba(66, 133, 244, 0.11)',
    border: 'rgba(66, 133, 244, 0.35)',
    label: 'Google Blue',
  },
  red: {
    key: 'red',
    hex: '#EA4335',
    softBg: 'rgba(234, 67, 53, 0.11)',
    border: 'rgba(234, 67, 53, 0.35)',
    label: 'Google Red',
  },
  yellow: {
    key: 'yellow',
    hex: '#FBBC05',
    softBg: 'rgba(251, 188, 5, 0.14)',
    border: 'rgba(251, 188, 5, 0.45)',
    label: 'Google Yellow',
  },
  green: {
    key: 'green',
    hex: '#34A853',
    softBg: 'rgba(52, 168, 83, 0.11)',
    border: 'rgba(52, 168, 83, 0.35)',
    label: 'Google Green',
  },
}

export const GOOGLE_COLORS_ORDERED = [
  '#4285F4',
  '#EA4335',
  '#FBBC05',
  '#34A853',
] as const

export interface ProjectMetric {
  label: string
  value: string
  subtext: string
}

export interface PipelineStep {
  code: string
  title: string
  detail: string
}

export interface ProjectItem {
  id: string
  indexLabel: string
  codename: string
  title: string
  subtitle: string
  category: string
  colorKey: GoogleColorKey
  accentHex: string
  coreModeLabel: string
  coreTelemetry: {
    engine: string
    vectorSpec: string
    runtime: string
    throughput: string
  }
  summary: string
  architectureOverview: string
  stack: string[]
  metrics: ProjectMetric[]
  pipeline: PipelineStep[]
  caseStudy: {
    problem: string
    solution: string
    engineeringHighlights: string[]
    impact: string
    chartType: 'rag-corpus' | 'local-latency' | 'audio-rag' | 'churn-features'
  }
}

export interface TechBadge {
  name: string
  category: string
  colorKey: GoogleColorKey
  glyph: string
}

export interface BentoItem {
  id: string
  type: 'experience' | 'education' | 'leadership' | 'event' | 'community' | 'certification'
  eyebrow: string
  title: string
  organization: string
  period: string
  location?: string
  colorKey: GoogleColorKey
  accentHex: string
  spanTwo?: boolean
  gradientTopBar?: boolean
  summary: string
  highlights: string[]
  tags: string[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  colorKey: GoogleColorKey
  tag: string
}

export const PROFILE = {
  fullName: 'Ritik Gautam Gajbhiye',
  shortName: 'RITIK',
  brandMark: 'RITIK.AI',
  role: 'AI & Data Science Engineer',
  headlineTop: 'RITIK GAJBHIYE',
  headlineBottom: 'ENGINEERING INTELLIGENCE',
  tagline:
    'Building retrieval-augmented legal engines, zero-cloud local LLM apps, multimodal audio assistants, and production machine learning pipelines.',
  location: 'Nagpur, Maharashtra, India',
  education: {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Tulsiramji Gaikwad Patil College of Engineering & Technology',
    graduationYear: '2027',
    location: 'Nagpur, Maharashtra',
  },
  contact: {
    email: 'ritikgajbhiye99@gmail.com',
    phone: '+91 8007691647',
    phoneHref: 'tel:+918007691647',
    linkedin: 'https://linkedin.com',
  },
  availability: 'OPEN FOR AI / DATA SCIENCE ROLES & INTERNSHIPS',
} as const

export const TECH_STACK_MARQUEE: TechBadge[] = [
  { name: 'Python', category: 'Core Runtime', colorKey: 'blue', glyph: 'PY' },
  { name: 'Llama 3.2', category: 'Local LLM', colorKey: 'red', glyph: 'L3' },
  { name: 'ChromaDB', category: 'Vector Store', colorKey: 'yellow', glyph: 'DB' },
  { name: 'FastAPI', category: 'Inference API', colorKey: 'green', glyph: 'FA' },
  { name: 'Whisper', category: 'Speech AI', colorKey: 'blue', glyph: 'WH' },
  { name: 'Scikit-learn', category: 'Classical ML', colorKey: 'red', glyph: 'SK' },
  { name: 'Gemini API', category: 'Multimodal AI', colorKey: 'yellow', glyph: 'GM' },
  { name: 'PyTorch', category: 'Deep Learning', colorKey: 'green', glyph: 'PT' },
  { name: 'Sentence Transformers', category: 'Embeddings', colorKey: 'blue', glyph: 'ST' },
  { name: 'Ollama', category: 'Edge Runtime', colorKey: 'red', glyph: 'OL' },
  { name: 'Flask', category: 'Web Engine', colorKey: 'yellow', glyph: 'FL' },
  { name: 'Pandas & NumPy', category: 'Data Science', colorKey: 'green', glyph: 'PD' },
]

export const FLAGSHIP_PROJECTS: ProjectItem[] = [
  {
    id: 'elipse-legal-rag',
    indexLabel: '01 / CORE-RAG',
    codename: 'ELIPSE',
    title: 'ELIPSE — AI-Powered Legal Research & Drafting Assistant',
    subtitle: 'High-volume Supreme Court Retrieval-Augmented Generation & automated legal document synthesis',
    category: 'ENTERPRISE RAG ENGINE',
    colorKey: 'blue',
    accentHex: '#4285F4',
    coreModeLabel: 'VECTOR-RAG CORE',
    coreTelemetry: {
      engine: 'OLLAMA LLAMA 3 + CHROMADB',
      vectorSpec: '300,000+ DENSE EMBEDDINGS',
      runtime: 'PYTHON / FLASK / DOCX',
      throughput: '24,522 SC PDF CORPUS',
    },
    summary:
      'RAG-based legal AI engine indexing 24,522 Indian Supreme Court judgment PDFs into 300,000+ dense semantic vector embeddings for grounded precedent lookup and automated legal drafting.',
    architectureOverview:
      'Batch-parses 24,522 Supreme Court judgments into overlapping semantic chunks, encodes them via Sentence Transformers into persistent ChromaDB collections, retrieves top-k precedents by cosine similarity, and synthesizes citation-backed drafts via Ollama Llama 3 exported directly to formatted .docx files using python-docx.',
    stack: [
      'Sentence Transformers',
      'ChromaDB',
      'Ollama Llama 3',
      'Python',
      'Flask',
      'python-docx',
    ],
    metrics: [
      { label: 'CORPUS SCALE', value: '24,522', subtext: 'Indian SC Judgment PDFs' },
      { label: 'VECTOR INDEX', value: '300K+', subtext: 'Dense Semantic Embeddings' },
      { label: 'DRAFT OUTPUT', value: '.DOCX', subtext: 'Structured Legal Export' },
    ],
    pipeline: [
      { code: 'INGEST', title: '24,522 PDFs', detail: 'Text extraction & legal metadata cleaning' },
      { code: 'EMBED', title: '300K+ Vectors', detail: 'Sentence Transformers chunk indexing' },
      { code: 'SEARCH', title: 'ChromaDB', detail: 'Top-k precedent semantic retrieval' },
      { code: 'DRAFT', title: 'Llama 3 -> DOCX', detail: 'Grounded reasoning & Flask export' },
    ],
    caseStudy: {
      problem:
        'Legal practitioners and law researchers spend hours manually scanning tens of thousands of Indian Supreme Court judgments to locate controlling precedents and assemble properly cited legal briefs.',
      solution:
        'Engineered ELIPSE, an end-to-end Retrieval-Augmented Generation system that transforms 24,522 historical Supreme Court judgment PDFs into a high-speed vector knowledge base exceeding 300,000 embeddings, paired with a Flask interface and local Llama 3 synthesis for instant drafting.',
      engineeringHighlights: [
        'Built resilient PDF parsing and legal-section chunking pipeline covering 24,522 Supreme Court judgment documents without losing citation context.',
        'Indexed 300,000+ dense embeddings inside ChromaDB using Sentence Transformers for low-latency semantic similarity retrieval.',
        'Orchestrated grounded prompt templates with Ollama Llama 3 to curb hallucinations and surface traceable case citations.',
        'Integrated python-docx within a Flask backend so generated arguments and petitions export cleanly into editable legal documents.',
      ],
      impact:
        'Demonstrated production-grade semantic retrieval and automated drafting completely decoupled from costly proprietary legal search subscriptions.',
      chartType: 'rag-corpus',
    },
  },
  {
    id: 'llama-gpt-desktop',
    indexLabel: '02 / LOCAL-LLM',
    codename: 'LLAMA GPT',
    title: 'Llama GPT — Privacy-First Local AI Desktop Application',
    subtitle: 'Zero-cloud on-device conversational intelligence powered by FastAPI, Ollama, and pywebview',
    category: 'ON-DEVICE AI SYSTEM',
    colorKey: 'red',
    accentHex: '#EA4335',
    coreModeLabel: 'OFFLINE-LLM CORE',
    coreTelemetry: {
      engine: 'OLLAMA + LLAMA 3.2',
      vectorSpec: '0 EXTERNAL API CALLS',
      runtime: 'FASTAPI + PYWEBVIEW',
      throughput: '100% AIR-GAPPED PRIVACY',
    },
    summary:
      'Self-contained desktop AI workstation delivering responsive Llama 3.2 inference entirely on-device with zero cloud telemetry, zero external API keys, and native desktop ergonomics.',
    architectureOverview:
      'Wraps a lightweight HTML/JS streaming chat interface inside a native OS window using pywebview, communicating over localhost with an asynchronous FastAPI orchestration server that streams token completions directly from local Ollama Llama 3.2 runtimes.',
    stack: [
      'Python',
      'FastAPI',
      'Ollama',
      'Llama 3.2',
      'pywebview',
      'HTML/JS',
    ],
    metrics: [
      { label: 'CLOUD LEAKAGE', value: '0%', subtext: 'Zero External API Calls' },
      { label: 'MODEL ENGINE', value: 'Llama 3.2', subtext: 'Local Ollama Inference' },
      { label: 'RUNTIME SHELL', value: 'Native', subtext: 'FastAPI + pywebview UI' },
    ],
    pipeline: [
      { code: 'UI', title: 'pywebview Shell', detail: 'Responsive HTML/JS desktop window' },
      { code: 'API', title: 'FastAPI Bridge', detail: 'Async localhost prompt routing' },
      { code: 'INFER', title: 'Ollama Engine', detail: 'Local quantized Llama 3.2 weights' },
      { code: 'GUARD', title: 'Zero Cloud', detail: 'Full offline execution & privacy' },
    ],
    caseStudy: {
      problem:
        'Sensitive technical documents, proprietary source code, and private drafts cannot safely be pasted into third-party cloud LLM endpoints without risking data exposure or recurring token costs.',
      solution:
        'Architected Llama GPT, a native desktop assistant combining FastAPI, Ollama Llama 3.2, and pywebview so users get a sleek ChatGPT-class desktop experience running 100% offline on local hardware.',
      engineeringHighlights: [
        'Designed a decoupled FastAPI backend handling asynchronous prompt orchestration, session memory, and clean streaming responses.',
        'Bundled an ultra-fast HTML/JS frontend inside pywebview to avoid Electron memory bloat while maintaining native OS desktop responsiveness.',
        'Eliminated every external network dependency — zero API keys, zero subscription locks, and full air-gapped operational security.',
        'Structured clean model switching hooks via Ollama so users can swap quantized Llama 3.2 variants based on local RAM/GPU budgets.',
      ],
      impact:
        'Delivered enterprise-grade data sovereignty for everyday developer and analyst workflows directly on consumer laptops.',
      chartType: 'local-latency',
    },
  },
  {
    id: 'ai-teaching-assistant',
    indexLabel: '03 / AUDIO-RAG',
    codename: 'TEACHING AI',
    title: 'AI-Assisted Teaching Assistant',
    subtitle: 'CLI multimodal RAG tool transforming long-form educational videos into instant interactive Q&A',
    category: 'MULTIMODAL CLI RAG',
    colorKey: 'yellow',
    accentHex: '#FBBC05',
    coreModeLabel: 'WHISPER-RAG CORE',
    coreTelemetry: {
      engine: 'OPENAI WHISPER + LLAMA 3.2',
      vectorSpec: 'TIMESTAMPED TRANSCRIPTS',
      runtime: 'PYTHON MULTIMODAL CLI',
      throughput: 'VIDEO -> SEMANTIC Q&A',
    },
    summary:
      'Command-line multimodal RAG assistant combining OpenAI Whisper speech recognition and Llama 3.2 reasoning to transcribe lecture videos, segment topics, and answer natural-language questions.',
    architectureOverview:
      'Extracts speech tracks from instructional videos, transcribes spoken explanations accurately via OpenAI Whisper, chunks transcripts into coherent conceptual windows, and feeds matched context blocks to Llama 3.2 for direct CLI Q&A over long lectures.',
    stack: [
      'Python',
      'OpenAI Whisper',
      'Llama 3.2',
      'Audio Chunking',
      'RAG Pipeline',
      'CLI Architecture',
    ],
    metrics: [
      { label: 'ASR ENGINE', value: 'Whisper', subtext: 'High-Accuracy Transcription' },
      { label: 'REASONING', value: 'Llama 3.2', subtext: 'Grounded Lecture Q&A' },
      { label: 'INTERFACE', value: 'CLI', subtext: 'Fast Scriptable Workflow' },
    ],
    pipeline: [
      { code: 'MEDIA', title: 'Lecture Video', detail: 'Audio track extraction pipeline' },
      { code: 'ASR', title: 'OpenAI Whisper', detail: 'Accurate speech-to-text transcript' },
      { code: 'CHUNK', title: 'Context Split', detail: 'Semantic windowing & retrieval' },
      { code: 'ASK', title: 'Llama 3.2 CLI', detail: 'Natural-language concept Q&A' },
    ],
    caseStudy: {
      problem:
        'Students revising hours of technical lecture recordings struggle to pinpoint where a specific concept was explained or ask clarifying follow-up questions grounded strictly in the instructor’s material.',
      solution:
        'Built a streamlined Python CLI multimodal RAG workflow uniting OpenAI Whisper transcription with Llama 3.2 contextual synthesis so any lecture recording becomes an immediately queryable tutor.',
      engineeringHighlights: [
        'Automated audio extraction and robust OpenAI Whisper transcription across variable speaker cadences and technical terminology.',
        'Engineered transcript chunking boundaries that preserve explanation continuity before semantic matching.',
        'Paired retrieved lecture passages with Llama 3.2 so responses directly reference course explanations rather than generic web answers.',
        'Crafted a clean, zero-friction CLI interface ideal for batch-processing multi-hour playlist directories.',
      ],
      impact:
        'Compressed multi-hour lecture review sessions into targeted seconds-long Q&A interactions running completely locally.',
      chartType: 'audio-rag',
    },
  },
  {
    id: 'telecom-churn-ml',
    indexLabel: '04 / CHURN-ML',
    codename: 'CHURN PIPELINE',
    title: 'Telecom Customer Churn Prediction & EDA Pipeline',
    subtitle: 'End-to-end statistical EDA, feature engineering, and supervised ML churn classification on IBM Telecom data',
    category: 'PREDICTIVE ML & EDA',
    colorKey: 'green',
    accentHex: '#34A853',
    coreModeLabel: 'PREDICTIVE-ML CORE',
    coreTelemetry: {
      engine: 'SCIKIT-LEARN CLASSIFIERS',
      vectorSpec: 'IBM TELECOM DATASET',
      runtime: 'PANDAS / NUMPY / SEABORN',
      throughput: 'END-TO-END ML PIPELINE',
    },
    summary:
      'Production-structured data science pipeline built during the CodeSoft internship performing deep exploratory analysis, engineered tenure/billing features, and classification modeling on the IBM Telecom dataset.',
    architectureOverview:
      'Cleans raw subscriber records, resolves missing billing entries, reveals retention drivers through Matplotlib & Seaborn visual diagnostics, encodes categorical contract/service attributes, and benchmarks Scikit-learn classifiers to flag high-risk churn cohorts.',
    stack: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Matplotlib',
      'Seaborn',
    ],
    metrics: [
      { label: 'BENCHMARK', value: 'IBM', subtext: 'Telecom Subscriber Dataset' },
      { label: 'WORKFLOW', value: 'E2E ML', subtext: 'EDA -> Features -> Models' },
      { label: 'INSIGHTS', value: 'Visual', subtext: 'Seaborn & Matplotlib Suite' },
    ],
    pipeline: [
      { code: 'CLEAN', title: 'Pandas & NumPy', detail: 'Null handling & type normalization' },
      { code: 'EDA', title: 'Seaborn Suite', detail: 'Contract, tenure & charge correlation' },
      { code: 'FEAT', title: 'Feature Eng.', detail: 'Encoding, scaling & risk signals' },
      { code: 'PRED', title: 'Scikit-learn', detail: 'Classification & metric evaluation' },
    ],
    caseStudy: {
      problem:
        'Telecom operators lose substantial recurring revenue to silent customer attrition because raw billing, contract, and support signals are rarely synthesized into actionable retention risk scores.',
      solution:
        'Developed a comprehensive Python ML and EDA workflow on the IBM Telecom Customer Churn dataset during the CodeSoft Data Science Internship, uncovering key attrition drivers and training reliable classification models.',
      engineeringHighlights: [
        'Executed rigorous data auditing and cleaning using Pandas and NumPy, resolving string-encoded total charges and skewed feature distributions.',
        'Produced diagnostic Matplotlib & Seaborn visual reports isolating month-to-month contracts, high monthly charges, and low tenure as primary churn catalysts.',
        'Engineered scaled numerical and one-hot encoded categorical pipelines inside Scikit-learn to prevent data leakage during train/test validation.',
        'Benchmarked supervised classification models with precision, recall, F1-score, and ROC evaluation tailored to imbalanced churn cohorts.',
      ],
      impact:
        'Translated raw telecom billing tables into clear business retention insights and a reproducible churn-scoring pipeline.',
      chartType: 'churn-features',
    },
  },
]

export const MANIFESTO_PILLARS = [
  {
    id: 'pillar-rag',
    projectId: 'elipse-legal-rag',
    tag: '01 / RETRIEVAL',
    title: 'Dense Vector RAG at Scale',
    metric: '300,000+ Embeddings',
    description:
      'Transforming unstructured 24K+ PDF archives into citation-grounded, millisecond-searchable legal knowledge bases.',
    colorKey: 'blue' as GoogleColorKey,
    accentHex: '#4285F4',
    bars: [38, 52, 64, 78, 86, 94, 100],
  },
  {
    id: 'pillar-local',
    projectId: 'llama-gpt-desktop',
    tag: '02 / PRIVACY',
    title: 'Zero-Cloud Local Inference',
    metric: '0 External API Calls',
    description:
      'Shipping native desktop LLM systems powered by Ollama, FastAPI, and Llama 3.2 with complete data sovereignty.',
    colorKey: 'red' as GoogleColorKey,
    accentHex: '#EA4335',
    bars: [92, 88, 95, 90, 96, 98, 100],
  },
  {
    id: 'pillar-audio',
    projectId: 'ai-teaching-assistant',
    tag: '03 / MULTIMODAL',
    title: 'Audio-to-Knowledge Pipelines',
    metric: 'Whisper + Llama 3.2',
    description:
      'Bridging speech recognition and semantic chunking so multi-hour lecture videos become interactive CLI tutors.',
    colorKey: 'yellow' as GoogleColorKey,
    accentHex: '#FBBC05',
    bars: [44, 62, 58, 76, 84, 91, 95],
  },
  {
    id: 'pillar-ml',
    projectId: 'telecom-churn-ml',
    tag: '04 / PREDICTION',
    title: 'End-to-End Classical ML',
    metric: 'IBM Churn Modeling',
    description:
      'Turning messy enterprise tabular datasets into rigorous EDA narratives, engineered features, and reliable classifiers.',
    colorKey: 'green' as GoogleColorKey,
    accentHex: '#34A853',
    bars: [50, 66, 72, 79, 85, 92, 96],
  },
]

export const BENTO_ITEMS: BentoItem[] = [
  {
    id: 'codesoft-internship',
    type: 'experience',
    eyebrow: 'EXPERIENCE • INTERNSHIP',
    title: 'Data Science Intern',
    organization: 'CodeSoft',
    period: 'June 2026 – July 2026',
    location: 'Remote',
    colorKey: 'blue',
    accentHex: '#4285F4',
    spanTwo: true,
    summary:
      'Engineered an end-to-end IBM Telecom Customer Churn Prediction workflow — moving from raw subscriber telemetry and exploratory visual analytics to feature engineering and tuned classification models.',
    highlights: [
      'Performed deep exploratory data analysis (EDA) uncovering contract & tenure churn catalysts',
      'Built clean preprocessing & feature engineering pipelines in Pandas, NumPy, and Scikit-learn',
      'Evaluated classification models and communicated business risk drivers via Matplotlib & Seaborn',
    ],
    tags: ['IBM Telecom Churn', 'EDA', 'Feature Engineering', 'Scikit-learn'],
  },
  {
    id: 'education-btech',
    type: 'education',
    eyebrow: 'EDUCATION • 2027',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'Tulsiramji Gaikwad Patil College of Engineering & Technology',
    period: 'Class of 2027',
    location: 'Nagpur, Maharashtra',
    colorKey: 'green',
    accentHex: '#34A853',
    summary:
      'Undergraduate CSE scholar specializing in applied Artificial Intelligence, Data Science, Retrieval-Augmented Generation, and full-stack ML engineering.',
    highlights: [
      'Active technical leader bridging academic CS theory with deployable AI systems',
      'Hands-on focus on NLP, vector search, local LLMs, and supervised ML pipelines',
    ],
    tags: ['B.Tech CSE', 'Nagpur, MH', 'AI & Data Science'],
  },
  {
    id: 'emulous-forum',
    type: 'leadership',
    eyebrow: 'LEADERSHIP • CSE DEPT',
    title: 'General Secretary',
    organization: 'Emulous Forum (CSE Department)',
    period: 'Department Leadership',
    colorKey: 'red',
    accentHex: '#EA4335',
    summary:
      'Leading student operations, technical sessions, peer collaboration, and engineering community programming across the Computer Science & Engineering department.',
    highlights: [
      'Directs departmental student initiatives and cross-year technical mentorship',
      'Coordinates faculty-student execution for workshops and coding showcases',
    ],
    tags: ['General Secretary', 'Community Lead', 'CSE Dept'],
  },
  {
    id: 'techscripta-aixplore',
    type: 'event',
    eyebrow: 'EVENT ORGANIZER • 2K25',
    title: 'Organizer — TechScripta',
    organization: 'AiXplore 2K25',
    period: '2025',
    colorKey: 'yellow',
    accentHex: '#FBBC05',
    summary:
      'Planned and executed TechScripta under AiXplore 2K25, orchestrating event logistics, technical curation, participant experience, and cross-functional volunteer squads.',
    highlights: [
      'Managed end-to-end scheduling, problem statements, and stage coordination',
      'Fostered high-energy technical discourse around emerging AI & software engineering',
    ],
    tags: ['TechScripta', 'AiXplore 2K25', 'Event Ops'],
  },
  {
    id: 'ieee-member',
    type: 'community',
    eyebrow: 'PROFESSIONAL BODY',
    title: 'IEEE Student Member',
    organization: 'Institute of Electrical and Electronics Engineers',
    period: 'Active Member',
    colorKey: 'blue',
    accentHex: '#4285F4',
    summary:
      'Engaged member of the global IEEE engineering network, tracking applied research standards across machine learning, edge computing, and responsible AI.',
    highlights: [
      'Connected to international research literature and student technical chapters',
      'Committed to rigorous engineering methodology and ethical AI design',
    ],
    tags: ['IEEE', 'Applied Research', 'Engineering Ethics'],
  },
  {
    id: 'certifications-card',
    type: 'certification',
    eyebrow: 'VERIFIED CREDENTIALS',
    title: 'IBM & Data Science Certifications',
    organization: 'IBM • CodeWithHarry',
    period: 'Completed Credentials',
    colorKey: 'green',
    accentHex: '#34A853',
    gradientTopBar: true,
    spanTwo: true,
    summary:
      'Formal industry and practitioner certifications reinforcing analytical rigor, statistical storytelling, Python data engineering, and end-to-end machine learning execution.',
    highlights: [
      'Introduction to Data Analyst — IBM (Data lifecycle, visualization & analytical modeling)',
      'Data Science Course — CodeWithHarry (Python stack, Pandas, NumPy, EDA & ML workflows)',
    ],
    tags: ['IBM Data Analyst', 'CodeWithHarry Data Science', 'Verified'],
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-rag',
    tag: 'RAG & VECTOR SEARCH',
    colorKey: 'blue',
    question: 'What AI & RAG architectures have you built?',
    answer:
      'My flagship RAG build is ELIPSE — a legal research and automated drafting assistant indexing 24,522 Indian Supreme Court judgment PDFs into over 300,000 dense vector embeddings via Sentence Transformers and ChromaDB, paired with Ollama Llama 3, Flask, and python-docx. I also engineered an AI-Assisted Teaching Assistant that combines OpenAI Whisper speech transcription with semantic chunking and Llama 3.2 for multimodal Q&A over long lecture videos.',
  },
  {
    id: 'faq-availability',
    tag: 'HIRING & ROLES',
    colorKey: 'green',
    question: 'Are you available for Data Science & GenAI internships/roles?',
    answer:
      'Yes! I am actively open to AI Engineering, Generative AI / RAG, Machine Learning, and Data Science internships and early-career opportunities (remote, hybrid, or on-site). I am pursuing my B.Tech in CSE (graduating 2027) and bring hands-on internship experience from CodeSoft plus production-minded portfolio systems. Reach out directly at ritikgajbhiye99@gmail.com or +91 8007691647.',
  },
  {
    id: 'faq-local-llm',
    tag: 'ON-DEVICE AI',
    colorKey: 'red',
    question: 'What is your experience with local & offline LLMs?',
    answer:
      'Privacy-first local inference is one of my core engineering focus areas. I built Llama GPT — a native desktop AI application using Python, FastAPI, Ollama, Llama 3.2, and pywebview that runs completely offline with zero external API dependencies. Both ELIPSE and the AI Teaching Assistant also harness local Ollama Llama 3 / 3.2 models, demonstrating practical fluency in local model serving, latency tuning, and zero-leakage architectures.',
  },
  {
    id: 'faq-stack',
    tag: 'CORE TECH STACK',
    colorKey: 'yellow',
    question: 'Which tech stack do you specialize in?',
    answer:
      'My primary stack spans Python, Llama 3 / 3.2, Ollama, ChromaDB, Sentence Transformers, OpenAI Whisper, Gemini API, PyTorch, FastAPI, Flask, pywebview, Scikit-learn, Pandas, NumPy, Matplotlib, and Seaborn. I focus on taking ideas from raw messy datasets or PDFs all the way to clean APIs, interactive interfaces, and reproducible ML pipelines.',
  },
  {
    id: 'faq-elipse-scale',
    tag: 'SYSTEM DESIGN',
    colorKey: 'blue',
    question: 'How did you process 24,522 Supreme Court judgment PDFs in ELIPSE?',
    answer:
      'Processing 24,522 multi-page legal PDFs required a structured batch ingestion pipeline: extracting clean text, segmenting judgments into context-preserving chunks, generating 300,000+ dense vector embeddings with Sentence Transformers, and persisting indexed collections in ChromaDB for sub-second similarity retrieval before feeding grounded citations into Llama 3 and exporting structured briefs via python-docx.',
  },
]
