import { ProfileData, ExperienceItem, ProjectItem, ServiceItem, EducationItem } from '../types/portfolio';

export const PROFILE_DATA: ProfileData = {
  name: "Ayush",
  fullName: "Ayush Gaudani",
  title: "AI/ML Engineer",
  secondaryTitle: "AI/ML Engineer | GenAI | LLM | RAG | Python",
  bio: "AI/ML Engineer with hands-on experience building production-oriented AI applications across Generative AI, LLMs, RAG, Machine Learning, Deep Learning, NLP, OCR, and automation.",
  about: "AI/ML Engineer with hands-on experience building production-oriented AI applications across Generative AI, LLMs, RAG, Machine Learning, Deep Learning, NLP, OCR, and automation. Experienced in Python, FastAPI, LangChain, LangGraph, Scikit-learn, TensorFlow, and PyTorch. Built real-world AI solutions for document intelligence, eligibility analysis, conversational AI, lead generation, CAPTCHA recognition, and automated data processing.",
  location: "Ahmedabad, India",
  email: "gaudaniayush019@gmail.com",
  phone: "+91 9510451829",
  github: "https://github.com/Ayush-program",
  linkedin: "https://linkedin.com/in/ayush-ai-engineer",
  resumeUrl: "/Ayush_Resume.pdf"
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Jain University",
    location: "Bangalore",
    period: "2025 – 2027"
  },
  {
    degree: "Data Science & AI/ML Engineer",
    institution: "DataMites Institute",
    location: "Ahmedabad",
    period: "2025"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Shree Swaminarayan College of Computer Science",
    location: "Bhavnagar",
    period: "2022 – 2025"
  }
];

export const SKILL_CATEGORIES = [
  {
    id: "languages_frameworks",
    categoryTitle: "Programming & Backend",
    skills: ["Python", "FastAPI", "REST APIs", "SQL", "Async APIs"]
  },
  {
    id: "llm_genai",
    categoryTitle: "LLM / GenAI",
    skills: ["RAG", "LangChain", "LangGraph", "Prompt Engineering", "OpenAI Integration", "LangSmith", "LLM", "Ollama", "Gemini"]
  },
  {
    id: "ml_deeplearning",
    categoryTitle: "ML / Deep Learning",
    skills: ["Scikit-learn", "TensorFlow", "PyTorch", "NLP", "Algorithms", "Predictive Modeling", "CNN", "Computer Vision", "OCR", "OpenCV"]
  },
  {
    id: "data_tools",
    categoryTitle: "Data / Database",
    skills: ["Vector Databases", "MySQL", "PostgreSQL", "Data Cleaning", "Data Pipelines", "ChromaDB", "FAISS", "SQLite", "Pandas", "NumPy", "Matplotlib", "Seaborn"]
  },
  {
    id: "soft_other",
    categoryTitle: "Automation & Tools",
    skills: ["Git", "API Integration", "Workflow Automation", "LLM Models", "GitHub", "Docker", "Selenium"]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "tender-eligibility-checker",
    title: "AI Tender Eligibility Checker",
    slug: "tender-eligibility-checker",
    description: "Built an AI-powered eligibility checker using LLMs and FastAPI to analyze tender documents, extract key criteria, and provide accurate, automated decision support.",
    problem: "Bidding enterprises lose hundreds of engineer-hours reviewing complex tender solicitation PDFs to determine if they qualify across technical experience, financial turnover, and certification requirements.",
    solution: "An automated document intelligence pipeline that ingests tender PDFs, extracts structured technical & financial clauses, compares them against company profiles using LLMs & vector search, and delivers evidence-backed decision reports.",
    technologies: ["Python", "FastAPI", "LLM", "RAG", "PDF Processing", "Embeddings", "Vector Database", "SQL"],
    architecture: "Tender PDF → Document Extraction → Requirement Extraction → Embeddings / Retrieval → LLM Analysis → Eligibility Decision → Evidence / Explanation",
    features: [
      "Automated Tender PDF processing & text chunking",
      "Clause-level technical & financial requirement extraction",
      "Deterministic capability matching against company repository",
      "Evidence-backed decision reports with verbatim source page citations",
      "FastAPI REST API integration for external platform sync"
    ],
    challenges: [
      "Handling scanned, multi-column, and non-standard PDF formats from municipal portals",
      "Preventing LLM hallucinations during strict financial qualification checks"
    ],
    results: [
      "90% reduction in tender qualification review time (from 6 hours to under 30 minutes)",
      "High accuracy in evidence retrieval with exact page number references"
    ],
    category: "GenAI / RAG",
    featured: true,
    githubUrl: "https://github.com/Ayush-program/Check-Eligibility-UsingLLM",
    demoUrl: "https://github.com/Ayush-program/Check-Eligibility-UsingLLM"
  },
  {
    id: "tender-chat-chatbot",
    title: "Tender Chat (RAG Chatbot)",
    slug: "tender-chat-chatbot",
    description: "Built a FastAPI chatbot using Groq and LangChain to answer tender consultancy queries and capture customer leads with SQLite lead storage and admin dashboard.",
    problem: "Prospective clients seeking tender consultancy require rapid automated Q&A while businesses need structured lead capture and analytics.",
    solution: "Developed a high-speed RAG chatbot utilizing Groq LLM inference, LangChain, SQLite-based lead tracking, chat logging, and an administrative usage dashboard.",
    technologies: ["Python", "FastAPI", "LangChain", "Groq", "RAG", "SQLite", "ChromaDB"],
    architecture: "User Query → LangChain RAG → Groq LLM → Answer + SQLite Lead Logging → Admin Dashboard",
    features: [
      "Fast response generation via Groq LLM & LangChain RAG",
      "Automated customer lead capture & validation",
      "SQLite-based lead storage & chat history logging",
      "Admin dashboard for lead tracking and usage analytics"
    ],
    challenges: [
      "Optimizing prompt guardrails for customer lead capture during live user sessions"
    ],
    results: [
      "Instant query resolution for tender consultancy leads",
      "Structured SQLite lead tracking with zero missed submissions"
    ],
    category: "GenAI / RAG",
    featured: true,
    githubUrl: "https://github.com/Ayush-program/Tender_chat",
    demoUrl: "https://github.com/Ayush-program/Tender_chat"
  },
  {
    id: "meeting-assistant-meeto",
    title: "Meeting Assistant (Meeto)",
    slug: "meeting-assistant-meeto",
    description: "Built an AI video assistant that transcribes YouTube/local videos and generates meeting summaries, action items, key decisions, and RAG-based transcript chat.",
    problem: "Long meeting recordings and video content lack rapid searchability, automated summary extraction, and multi-lingual translation.",
    solution: "Built an end-to-end intelligence system integrating Whisper & Sarvam AI for transcription, ChromaDB & LangChain for RAG transcript search, and Mistral AI for summary & action item generation.",
    technologies: ["Python", "LangChain", "Mistral AI", "ChromaDB", "Whisper", "Sarvam AI", "RAG"],
    architecture: "Video / Audio Input → Whisper / Sarvam AI Transcription → Chunking & Embeddings → ChromaDB → Mistral AI RAG Chat & Summarization",
    features: [
      "Automated transcription of YouTube videos & local audio files",
      "Multilingual transcription support using Sarvam AI & Whisper",
      "Automated extraction of meeting summaries, action items, key decisions, & open questions",
      "RAG-based transcript Q&A chat using LangChain & ChromaDB"
    ],
    challenges: [
      "Handling audio noise and multi-speaker overlapping speech in video recordings"
    ],
    results: [
      "High transcription accuracy across English and regional Indian languages",
      "Instant action item breakdown from long meeting recordings"
    ],
    category: "GenAI / RAG",
    featured: true,
    githubUrl: "https://github.com/Ayush-program/Meeto",
    demoUrl: "https://github.com/Ayush-program/Meeto"
  },
  {
    id: "captcha-ocr-tender-downloader",
    title: "CAPTCHA Recognition & Automatic Downloading System",
    slug: "captcha-ocr-tender-downloader",
    description: "Developed and trained a CNN-based CAPTCHA recognition model using 10,000+ custom-labeled alphanumeric images, integrated with an automated downloading pipeline using OCR, deep learning, and Selenium.",
    problem: "Government e-procurement portals enforce image CAPTCHA challenges on every download request, blocking standard scrapers.",
    solution: "Combined image preprocessing, feature extraction, and a custom-trained Convolutional Neural Network (CNN) OCR model with Selenium web automation to recognize 6-character CAPTCHAs automatically, fetch tender archives, and log metadata.",
    technologies: ["Python", "Selenium", "OCR", "CNN", "Deep Learning", "OpenCV", "MySQL"],
    architecture: "Tender Portal → Selenium → CAPTCHA → Image Preprocessing → CNN OCR Model → Verification → Download → Metadata Logging",
    features: [
      "CNN-based CAPTCHA recognition model trained on 10,000+ custom-labeled alphanumeric images",
      "Image preprocessing, feature extraction, and deep learning for 6-character CAPTCHA recognition",
      "Automated portal navigation, file retrieval, validation, and Tender ID naming",
      "MySQL transactional metadata logging"
    ],
    challenges: [
      "Handling distorted characters and background noise in portal CAPTCHAs"
    ],
    results: [
      "Automated bulk tender document downloads with reduced manual intervention",
      ">94% single-attempt CAPTCHA recognition accuracy"
    ],
    category: "Computer Vision & Automation",
    featured: true,
    githubUrl: "https://github.com/Ayush-program",
    demoUrl: "https://github.com/Ayush-program"
  },
  {
    id: "ai-lead-generation-agent",
    title: "AI Lead Generation Agent",
    slug: "ai-lead-generation-agent",
    description: "Developed an AI-powered lead generation agent to identify potential businesses based on city, product/service category, and business requirements with automated research and structured lead extraction.",
    problem: "Manually discovering, researching, and qualifying potential business leads across cities and service categories is time-consuming and inconsistent.",
    solution: "Designed an AI automation workflow for business discovery, data extraction, filtering, validation, and structured lead presentation collecting company name, contact details, category, and address.",
    technologies: ["Python", "AI Agents", "LLM", "LangChain", "Workflow Automation", "Data Extraction", "API Integration"],
    architecture: "Search Criteria (City / Category / Requirements) → AI Discovery Agent → Web Research & Extraction → Filtering & Validation → Structured Lead Output",
    features: [
      "Targeted business discovery by city, product/service category, and business requirements",
      "Automated business research and extraction of company name, contact details, category, and address",
      "End-to-end workflow for discovery, extraction, filtering, validation, and structured lead presentation"
    ],
    challenges: [
      "Ensuring extracted business records remain accurate, deduplicated, and consistently structured"
    ],
    results: [
      "Replaced repetitive manual lead prospecting with an automated AI discovery pipeline"
    ],
    category: "AI Agents & Automation",
    featured: true,
    githubUrl: "https://github.com/Ayush-program",
    demoUrl: "https://github.com/Ayush-program"
  },
  {
    id: "earthquake-prediction",
    title: "Earthquake Risk & Severity Prediction",
    slug: "earthquake-prediction",
    description: "Built and evaluated ML models across seismic data for earthquake magnitude and risk tier classification using Python, Pandas, and Scikit-learn.",
    problem: "Analyzing seismic patterns requires feature engineering to score regional risk levels.",
    solution: "Trained classification and regression models in Scikit-learn to analyze seismic features.",
    technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn"],
    architecture: "Seismic Data → Feature Engineering → Model Benchmark → Risk Mapping",
    features: ["Supervised ML modeling", "Seismic feature evaluation", "Model evaluation metrics"],
    category: "Machine Learning",
    featured: false,
    githubUrl: "https://github.com/Ayush-program"
  },
  {
    id: "heart-disease-prediction",
    title: "Heart Disease Risk Classification",
    slug: "heart-disease-prediction",
    description: "Supervised classification model for predicting cardiovascular disease risk based on clinical indicators.",
    problem: "Clinical datasets require data preprocessing and feature scaling to improve model accuracy.",
    solution: "Built supervised classification models using Python, Pandas, and Scikit-learn to evaluate heart disease risk factors.",
    technologies: ["Python", "Scikit-learn", "Pandas", "Seaborn"],
    architecture: "Clinical Data → Preprocessing & Feature Scaling → Classification Fit → Risk Score",
    features: ["Supervised classification modeling", "Feature scaling", "ROC-AUC evaluation"],
    category: "Machine Learning",
    featured: false,
    githubUrl: "https://github.com/Ayush-program"
  },
  {
    id: "salary-prediction",
    title: "Predictive Salary Analytics Model",
    slug: "salary-prediction",
    description: "Machine learning regression model estimating compensation benchmarks based on technical skill features and experience.",
    problem: "Estimating salary metrics requires non-linear regression modeling over skill indicators.",
    solution: "Trained regression algorithms in Scikit-learn with feature preprocessing to deliver salary predictions.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    architecture: "Tabular Data → Encoding & Preprocessing → Supervised Regression → Benchmark Prediction",
    features: ["Supervised regression fit", "Feature correlation evaluation", "Salary prediction module"],
    category: "Machine Learning",
    featured: false,
    githubUrl: "https://github.com/Ayush-program"
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "AI/ML Engineer",
    company: "SparklySense pvt",
    location: "Ahmedabad",
    period: "01/2026 – 12/2026",
    description: "Building automated tender data-collection pipelines, deep learning CAPTCHA OCR solutions, and LLM-powered tender eligibility-checking systems.",
    responsibilities: [
      "Developed an automated tender downloading and data-collection pipeline using Python and Selenium to streamline tender document processing and reduce repetitive manual work.",
      "Built a CAPTCHA OCR solution using Python and deep learning for automated CAPTCHA recognition within secured tender-portal workflows.",
      "Designed an LLM-powered eligibility-checking system using FastAPI to analyze tender documents, extract eligibility requirements, and generate structured decision-support results."
    ]
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "ai-agents",
    title: "AI Agents & LangGraph",
    icon: "Bot",
    description: "Autonomous agentic workflows using LangChain, LangGraph, and LangSmith that reason, call tools, and execute multi-step business actions."
  },
  {
    id: "rag-applications",
    title: "RAG Applications",
    icon: "Database",
    description: "Production Retrieval-Augmented Generation systems using ChromaDB, FAISS, Mistral AI, OpenAI, and Groq over private documents."
  },
  {
    id: "ai-automation",
    title: "AI & Portal Automation",
    icon: "Zap",
    description: "Automated tender downloaders, web scrapers, data extraction pipelines, and database sync workflows."
  },
  {
    id: "computer-vision",
    title: "Computer Vision & OCR",
    icon: "Eye",
    description: "Deep learning CAPTCHA solvers, custom CNN OCR models, OpenCV image processing, and document layout parsing."
  },
  {
    id: "meeting-intelligence",
    title: "Meeting & Video AI",
    icon: "Mic",
    description: "Audio/video transcription using Whisper & Sarvam AI, multilingual transcript chat, meeting summaries, and action-item extraction."
  },
  {
    id: "predictive-ai",
    title: "Predictive ML Modeling",
    icon: "TrendingUp",
    description: "Supervised classification, regression, bid price prediction, and tabular dataset preprocessing with Scikit-learn & TensorFlow."
  }
];

export const WORKFLOW_STEPS = [
  { step: "01", title: "Business Problem", desc: "Understand client requirements, operational bottlenecks, and domain objectives." },
  { step: "02", title: "Requirement Analysis", desc: "Define technical scope, vector retrieval strategy, and evaluation metrics." },
  { step: "03", title: "Data & PDF Processing", desc: "Build extraction, chunking, OCR, and embedding pipelines." },
  { step: "04", title: "AI / ML Solution", desc: "Develop custom LLM prompts, agentic workflows, or ML models." },
  { step: "05", title: "API Development", desc: "Package intelligent solutions into high-speed FastAPI REST endpoints." },
  { step: "06", title: "Testing & Validation", desc: "Rigorous testing for latency, accuracy, edge cases, and hallucinations." },
  { step: "07", title: "Deployment", desc: "Containerized deployment to Vercel (Frontend) and Render (Backend)." },
  { step: "08", title: "Monitoring & Improvement", desc: "Continuous feedback loop and telemetry optimization." }
];

export const ACHIEVEMENTS_STATS = [
  { label: "AI/ML Projects Built", value: "10+", suffix: "" },
  { label: "Core AI Frameworks", value: "5+", suffix: " (LangChain, LangGraph, RAG, PyTorch, Scikit)" },
  { label: "Automation Systems", value: "Multiple", suffix: " Production Pipelines" },
  { label: "Backend REST APIs", value: "FastAPI", suffix: " High Performance" }
];
