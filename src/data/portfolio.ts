export const PROFILE = {
  name: "Kolla Sesha Sai",
  brand: "SS.",
  role: "AI & Software Developer",
  location: "Bengaluru, India",
  email: "seshasai7d7@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=seshasai7d7@gmail.com",
  linkedin: "https://linkedin.com/in/sesha-sai-kolla",
  github: "https://github.com/seshasai7d7-source",
  heroSummary:
    "I build intelligent applications and scalable backend systems using Python, APIs, databases, and modern AI technologies. I enjoy turning complex problems into practical, reliable software solutions.",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export interface SkillCategory {
  title: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    items: ["Python", "SQL", "TypeScript"],
  },
  {
    title: "Backend Development",
    items: ["FastAPI", "Flask", "REST APIs", "SQLAlchemy", "Pydantic"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "ChromaDB", "pgvector"],
  },
  {
    title: "AI / Machine Learning",
    items: [
      "Generative AI",
      "RAG",
      "Embeddings",
      "NLP",
      "Scikit-learn",
      "Pandas",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Cloud / DevOps / Tools",
    items: [
      "AWS",
      "Docker",
      "Git",
      "Linux",
      "Pytest",
      "Postman",
      "SonarQube",
      "Jira",
      "Confluence",
      "Claude Code",
      "Cursor",
      "MCP",
    ],
  },
];

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status?: string;
  description: string;
  features: string[];
  technologies: string[];
  githubUrl: string;
  featured: boolean;
  accent: "cyan" | "teal" | "blue";
  highlightMetric?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "mediflow",
    number: "01",
    title: "MediFlow Pharmacy Platform",
    subtitle: "Full-Stack & AI Workflow Platform",
    status: "Active Development",
    description:
      "A pharmacy management and digital prescription workflow platform designed around customer, pharmacist, and administrator workflows — combining structured order and inventory handling with AI-assisted prescription extraction.",
    features: [
      "Prescription upload",
      "Prescription review workflows",
      "Medicine catalogue",
      "Inventory management",
      "Order lifecycle management",
      "Pharmacist workflows",
      "Customer workflows",
      "Admin management",
    ],
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "Gemini API",
    ],
    githubUrl: "https://github.com/seshasai7d7-source/mediflow-pharmacy-platform",
    featured: true,
    accent: "cyan",
  },
  {
    id: "ai-job-search-agent",
    number: "02",
    title: "AI Job Search Agent",
    subtitle: "Automation & Data Processing",
    description:
      "An AI-assisted job discovery and tracking application that collects listings from public Greenhouse and Lever APIs, filters opportunities using configurable YAML rules, and ranks relevant positions.",
    features: [
      "Automated job listing collection",
      "YAML-based filtering & scoring",
      "CSV reports",
      "Application tracking",
    ],
    technologies: ["Python", "Pandas", "Requests", "Pytest"],
    githubUrl: "https://github.com/seshasai7d7-source",
    featured: false,
    accent: "teal",
  },
  {
    id: "fake-job-post-prediction",
    number: "03",
    title: "Fake Job Post Prediction",
    subtitle: "Machine Learning & NLP",
    highlightMetric: "0.92 F1 Score",
    description:
      "An NLP-based classification system focused on detecting potentially fraudulent job postings. Includes feature processing, model evaluation using accuracy and F1 score, and a Flask interface for predictions.",
    features: [
      "NLP-based classification",
      "Feature processing & model evaluation",
      "Batch CSV prediction",
      "Flask interface",
    ],
    technologies: ["Python", "NLP", "Scikit-learn", "Pandas", "Flask"],
    githubUrl: "https://github.com/seshasai7d7-source",
    featured: false,
    accent: "blue",
  },
  {
    id: "zomato-restaurant-analytics",
    number: "04",
    title: "Zomato Restaurant Analytics",
    subtitle: "Data Science & Clustering",
    description:
      "A restaurant analytics project exploring restaurant datasets and applying K-Means clustering to segment restaurants based on selected characteristics, paired with a Streamlit workflow.",
    features: [
      "Exploratory data analysis",
      "K-Means clustering",
      "Feature preprocessing",
      "Streamlit workflow",
    ],
    technologies: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    githubUrl:
      "https://github.com/seshasai7d7-source/Zomato-Restaurant-Analytics",
    featured: false,
    accent: "teal",
  },
];

export const EXPERIENCE = {
  company: "Indegene",
  role: "Backend Developer (AI/ML)",
  duration: "March 2026 – October 2026",
  location: "Bengaluru, India",
  metrics: [
    { value: "15", label: "FastAPI endpoints" },
    { value: "83%", label: "Pytest coverage" },
    { value: "1,000+", label: "SonarQube findings addressed" },
    { value: "70%", label: "RAG POC accuracy" },
  ],
  highlights: [
    "Developed and maintained 15 REST APIs using FastAPI, SQLAlchemy, PostgreSQL, and Pydantic.",
    "Worked on the document ingestion module, supporting UI-driven file ingestion and token-usage breakdown.",
    "Participated in API testing using Pytest (reaching 83% coverage) and validated endpoints with Postman.",
    "Built RAG prototypes using ChromaDB and pgvector, achieving 70% answer accuracy in POC evaluation.",
    "Addressed 1,000+ SonarQube findings to improve code quality and maintainability.",
    "Worked on debugging, code improvements, migration-related tasks, knowledge-transfer sessions, and Confluence documentation.",
  ],
  technologies: [
    "Python",
    "FastAPI",
    "SQLAlchemy",
    "PostgreSQL",
    "Pydantic",
    "Pytest",
    "Postman",
    "SonarQube",
    "ChromaDB",
    "pgvector",
    "Docker",
    "Git",
  ],
};

export const EDUCATION = {
  degree: "B.Tech in Computer Science and Engineering (Artificial Intelligence)",
  institution: "Dr. M.G.R. Educational and Research Institute",
  duration: "2022 – 2026",
  location: "Chennai, India",
  cgpa: "7.9/10",
  coursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Database Management Systems",
    "Machine Learning",
    "Artificial Intelligence",
  ],
};

export const CERTIFICATIONS = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
  },
  {
    title: "Infosys Cloud Certificate A+",
    issuer: "Infosys Finishing School for Employability",
  },
];
