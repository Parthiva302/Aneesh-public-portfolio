export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  category: "Featured AI Product" | "AI Platform" | "Full Stack" | "Civic AI" | "Web App";
  description: string;
  problem: string;
  solution: string;
  highlights: string[];
  tech: string[];
  github: string;
  demo?: string;
  accent: string;
  accentHex: string;
  featured?: boolean;
}

export const PROFILE = {
  name: "B. Parthiva Aneesh",
  shortName: "PARTHIVA ANEESH",
  role: "AI Engineer & Full Stack Developer",
  university: "SRM University AP",
  degree: "B.Tech CSE — AI & Future Technologies",
  cgpa: "9.08",
  email: "parthivaaneesh@gmail.com",
  github: "https://github.com/Parthiva302",
  linkedin: "https://www.linkedin.com/in/parthiva-aneesh/",
  resumePath: "/Parthiva_Aneesh_Resume.pdf",
  intro:
    "Architecting intelligent AI-native applications, RAG pipelines, autonomous agent workflows, and high-craft full-stack products from concept to production.",
  interests: [
    "AI Engineering",
    "Large Language Models (LLMs)",
    "Retrieval-Augmented Generation (RAG)",
    "AI Agents & Tool Use",
    "Full Stack Development",
    "Interactive 3D Web Systems",
  ],
};

export interface ProofNestStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  windowTitle: string;
  badge: string;
}

export const PROOFNEST_DATA = {
  slug: "proofnest",
  title: "ProofNest",
  tagline: "Intelligent Product & Purchase Management with Invoice OCR & AI Assistant",
  description:
    "An end-to-end product and purchase management platform that transforms raw invoices into structured, searchable records using OCR extraction, human-in-the-loop verification, and a conversational AI Product Assistant.",
  tech: [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "MongoDB Atlas",
    "Mongoose",
    "OCR & AI APIs",
  ],
  github: "https://github.com/Parthiva302",
  stages: [
    {
      id: "upload",
      step: "01",
      title: "Invoice Upload",
      subtitle: "Ingest receipts & PDFs",
      description:
        "Users drop a retail invoice, PDF, or receipt image into the ProofNest ingestion workspace to initiate automated document parsing.",
      windowTitle: "proofnest.app/invoices/upload",
      badge: "Ingestion",
    },
    {
      id: "ocr",
      step: "02",
      title: "OCR Extraction",
      subtitle: "Parse line items & metadata",
      description:
        "OCR and AI extraction pipelines identify vendor details, product names, unit prices, totals, and purchase dates directly from the uploaded document.",
      windowTitle: "proofnest.app/ocr-pipeline",
      badge: "OCR Engine",
    },
    {
      id: "review",
      step: "03",
      title: "Review Before Saving",
      subtitle: "Human-in-the-loop verification",
      description:
        "An editable verification workspace lets users inspect, correct, or confirm extracted product names, prices, and purchase dates before committing to MongoDB Atlas.",
      windowTitle: "proofnest.app/invoices/review",
      badge: "Verification",
    },
    {
      id: "manage",
      step: "04",
      title: "Product Management",
      subtitle: "Structured purchase ledger",
      description:
        "Verified items flow into a clean product and purchase management dashboard organized by category, purchase date, warranty context, and spend.",
      windowTitle: "proofnest.app/vault",
      badge: "MongoDB Vault",
    },
    {
      id: "assistant",
      step: "05",
      title: "AI Product Assistant",
      subtitle: "Conversational purchase intelligence",
      description:
        "Users query their saved purchase history in natural language—asking about recent expenses, specific items, or purchase dates through the integrated AI Product Assistant.",
      windowTitle: "proofnest.app/assistant",
      badge: "AI Copilot",
    },
  ] as ProofNestStage[],
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "nextstep-ai",
    title: "NextStep AI",
    tagline: "Student Career Intelligence Platform",
    category: "AI Platform",
    description:
      "An AI-powered student career intelligence platform providing unified resume analysis, placement readiness scoring, skill-gap detection, and personalized learning roadmaps.",
    problem:
      "Students struggle to understand their career readiness and receive fragmented guidance across disconnected platforms.",
    solution:
      "A unified AI career intelligence workspace delivering personalized insights, skill-gap analysis, and actionable learning roadmaps.",
    highlights: [
      "Resume Analysis & Feedback",
      "AI Career Path Guidance",
      "Placement Readiness Score",
      "Skill Gap Detection",
      "Personalized Learning Paths",
      "AI Opportunity Matching",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "OpenAI", "PostgreSQL"],
    github: "https://github.com/Parthiva302",
    accent: "from-violet-500 to-blue-500",
    accentHex: "#8B5CF6",
  },
  {
    slug: "haven",
    title: "Haven — Safe Space",
    tagline: "Privacy-First Emotional Well-Being App",
    category: "Web App",
    description:
      "A privacy-first emotional well-being application offering guided breathing exercises, mood logging, and reflection tools to help users release stress and grow.",
    problem:
      "Many wellness apps overwhelm users with noisy feeds and invasive tracking instead of offering a calm, private space.",
    solution:
      "A serene, local-first interface combining guided breathing timers, tactile mood check-ins, and private reflection prompts.",
    highlights: [
      "Guided breathing sessions with rhythmic visual cues",
      "Private mood logging & reflection journal",
      "Fluid Framer Motion transitions designed for calm",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide Icons"],
    github: "https://github.com/Parthiva302/Haven-Hackathon",
    demo: "https://haven-hackathon.vercel.app/",
    accent: "from-emerald-500 to-cyan-500",
    accentHex: "#10B981",
  },
  {
    slug: "ratefluencer-studio",
    title: "RateFluencer Studio",
    tagline: "Creator Economy Review & Transparency Hub",
    category: "Full Stack",
    description:
      "An influencer review hub creating transparency in the creator economy with structured reviews of creator-led products, courses, and communities.",
    problem:
      "Audiences lack a transparent, structured place to evaluate creator-led courses, products, and paid communities before buying.",
    solution:
      "A full-stack review platform built with React, Node.js, and Express enabling verified community feedback and creator discovery.",
    highlights: [
      "Structured reviews for creator courses, products, and communities",
      "Full-stack REST API with Node.js and Express",
      "Clean, responsive discovery interface",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "Vercel"],
    github: "https://github.com/Parthiva302/ratefluencer",
    demo: "https://ratefluencer-ten.vercel.app/",
    accent: "from-amber-500 to-orange-500",
    accentHex: "#F59E0B",
  },
  {
    slug: "election-guide-ai",
    title: "Election Guide AI",
    tagline: "Multilingual Civic & Voter Assistant",
    category: "Civic AI",
    description:
      "A multilingual civic assistant powered by Gemini API to simplify democratic processes, explain ballot measures, and assist first-time voters.",
    problem:
      "First-time voters and multilingual communities often face dense, inaccessible civic documentation.",
    solution:
      "An interactive AI civic guide that breaks down ballot concepts and voting workflows in clear, accessible language.",
    highlights: [
      "Multilingual civic Q&A powered by Gemini API",
      "Clear breakdown of ballot measures & voting steps",
      "Accessible, responsive UI with Framer Motion",
    ],
    tech: ["React", "Tailwind CSS", "Gemini API", "Framer Motion", "Lucide"],
    github: "https://github.com/Parthiva302/election-assistant-ai",
    demo: "https://election-assistant-ai-eight.vercel.app/",
    accent: "from-blue-500 to-cyan-400",
    accentHex: "#3B82F6",
  },
];

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    subtitle: "Core intelligence & document pipelines",
    accent: "#8B5CF6",
    items: ["Python", "OCR Pipelines", "Prompt Engineering", "Applied ML", "Embeddings", "Model Evaluation"],
  },
  {
    id: "llms-agents",
    title: "LLMs & AI Agents",
    subtitle: "Orchestration, retrieval & tool-use",
    accent: "#06B6D4",
    items: ["OpenAI APIs", "Gemini API", "LangChain", "LangGraph", "Hugging Face", "RAG Systems", "AI Agents"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Interactive UI, motion & 3D web",
    accent: "#3B82F6",
    items: ["React", "Next.js 15", "TypeScript", "JavaScript", "Tailwind CSS", "Three.js / R3F", "GSAP", "Framer Motion"],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "APIs, auth & server architecture",
    accent: "#A855F7",
    items: ["Node.js", "Express.js", "RESTful APIs", "Next.js Route Handlers", "Authentication"],
  },
  {
    id: "databases",
    title: "Databases",
    subtitle: "Relational & document persistence",
    accent: "#10B981",
    items: ["MongoDB Atlas", "Mongoose", "PostgreSQL", "Supabase"],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    subtitle: "Shipping, design & collaboration",
    accent: "#F59E0B",
    items: ["Git", "GitHub", "Vercel", "Figma", "VS Code"],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string;
  points: string[];
  tech: string[];
  accent: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Open Source Contributor",
    company: "GirlScript Summer of Code",
    duration: "May 2026 - Present",
    description:
      "Selected as a contributor for GSSoC 2026. Contributing to multiple open-source repositories and building developer utilities under mentor guidance.",
    points: [
      "Contributing to 5+ open-source repositories including Brownie Bliss, BiblioDrift, DevPath, CricScope, and career-pilot.",
      "Building developer utilities and modern web features under mentor guidance.",
      "Collaborating with community workflows using Git and GitHub.",
    ],
    tech: ["Git", "GitHub", "React", "JavaScript", "TypeScript"],
    accent: "#F59E0B",
  },
  {
    role: "Front-end AI Engineering Intern",
    company: "FlyRank AI",
    duration: "Jun 2026 - Present",
    description:
      "Focusing on Front-end AI Engineering, application performance optimization, and integrating AI models into user interfaces.",
    points: [
      "Building AI-integrated user interfaces that handle large language model responses seamlessly.",
      "Developing, prototyping, and testing modern web features to optimize visual performance.",
    ],
    tech: ["React", "Tailwind CSS", "AI APIs"],
    accent: "#3B82F6",
  },
  {
    role: "Web Developer (Dual Roles)",
    company: "InAmigos Foundation",
    duration: "Jun 2026 - Present",
    description:
      "Executing dual tracks focusing on both web application development and AI blog/content optimization.",
    points: [
      "AI Blog Writing: Creating AI-assisted blog content and LinkedIn strategy for a developer audience.",
      "Web Developer: Improving website UX/UI, building responsive web features with React and Tailwind CSS, and implementing modern design systems.",
    ],
    tech: ["React", "Tailwind CSS", "Figma", "AI Tools"],
    accent: "#8B5CF6",
  },
  {
    role: "Web Developer Intern",
    company: "SkillCraft Technology",
    duration: "Jun 2026",
    description:
      "Built modular front-end interfaces, optimized SQL database queries, and implemented RESTful API routes.",
    points: [
      "Built modular, reusable React components with Tailwind CSS.",
      "Designed and optimized SQL database queries in PostgreSQL.",
      "Implemented secure authentication and RESTful APIs.",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "PostgreSQL", "Express"],
    accent: "#10B981",
  },
];

export const CERTIFICATIONS = [
  { name: "AI Agents Fundamentals", issuer: "Hugging Face", accent: "#F59E0B" },
  { name: "AI Fluency Framework & Foundations", issuer: "Anthropic", accent: "#E2E8F0" },
  { name: "Prompt Engineering Guide", issuer: "Google", accent: "#3B82F6" },
  { name: "Introduction to Generative AI Studio", issuer: "Simplilearn", accent: "#06B6D4" },
  { name: "Claude 101", issuer: "Anthropic", accent: "#8B5CF6" },
];
