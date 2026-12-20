export type ProjectCategory =
  | "All"
  | "Full-Stack & Concurrency"
  | "Systems & Core CS";

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  period: string;
  status?: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  highlights: string[];
  stack: string[];
  metrics?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  hasConcurrencySim?: boolean;
}

export interface ResearchFocusItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  keywords: string[];
  accent: "indigo" | "cyan" | "emerald" | "violet";
}

export interface TimelineEntry {
  id: string;
  type: "education" | "experience";
  title: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  details: string[];
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  issued: string;
  verifyId: string;
  verifyUrl: string;
  focus: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Abdul Rafay",
  shortRole: "BSCS Student • Software Engineering & Full-Stack Developer",
  headlineRole:
    "5th-Semester BS Computer Science (BSCS) Student | Software Engineering & Full-Stack Web Developer",
  location: "Lahore, Pakistan",
  availabilityBadge:
    "BSCS Student • Open to 2027 International Research & SWE Internships",
  availabilityShort:
    "Available • 2027 International Research & SWE Internships",
  bio: "Results-driven 5th-semester Bachelor of Science in Computer Science (BSCS) student at Qarshi University, Lahore, pursuing international research placements (2027) and software engineering internships. Strong foundation across systems programming, object-oriented design, database architecture, and modern full-stack web engineering using React, Next.js, Node.js, Java, and C++. Experienced in architecting high-concurrency backends and shipping production-ready web platforms using Git, GitHub, Vercel, and AI-assisted development workflows, backed by live commercial e-commerce operations experience.",
  metrics: [
    { label: "Current Standing", value: "5th Sem BSCS", sub: "Qarshi University" },
    { label: "Expected Graduation", value: "June 2028", sub: "2024 – 2028" },
    { label: "Medium of Instruction", value: "English", sub: "Fluent + Urdu Native" },
    { label: "Target Placement", value: "2027 Cohort", sub: "Research & SWE" },
  ],
  contact: {
    email: "iamabdulrafayy@gmail.com",
    universityEmail: "24l-0043@qu.edu.pk",
    phone: "+92 318 4504766",
    github: "https://github.com/iamabdulrafey-005",
    linkedin: "https://www.linkedin.com/in/abdul-rafay2005",
    cvPath: "/Abdul_Rafay_CV.pdf",
  },
} as const;

export const RESEARCH_FOCUS: ResearchFocusItem[] = [
  {
    id: "ai-engineering",
    title: "Artificial Intelligence & AI-Assisted Engineering",
    tag: "FOCUS 01",
    description:
      "Exploring applied AI systems, intelligent software workflows, and human-AI engineering pipelines backed by Google AI certification.",
    keywords: ["Applied AI", "LLM Workflows", "Antigravity / Claude / Gemini"],
    accent: "indigo",
  },
  {
    id: "concurrency-db",
    title: "High-Concurrency Backend & Database Architecture",
    tag: "FOCUS 02",
    description:
      "Designing transaction-safe relational schemas, atomic seat-hold locks, and fault-tolerant REST backends that eliminate race conditions.",
    keywords: ["PostgreSQL", "Redis Locks", "ACID Transactions"],
    accent: "cyan",
  },
  {
    id: "fullstack-ui",
    title: "Full-Stack Web Engineering & Interactive UI/UX",
    tag: "FOCUS 03",
    description:
      "Shipping accessible, sub-second React and Next.js applications with clean API boundaries, CI/CD deployment, and responsive architecture.",
    keywords: ["Next.js", "React", "TypeScript", "Vercel CI/CD"],
    accent: "violet",
  },
  {
    id: "cybersecurity-systems",
    title: "Cybersecurity Foundations & Systems Programming",
    tag: "FOCUS 04",
    description:
      "Ground-up CS rigor across OS scheduling, process synchronization, memory allocation, and security fundamentals in C, C++, and Java.",
    keywords: ["OS Internals", "C / C++", "Java OOP", "Security Basics"],
    accent: "emerald",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "surgeticket",
    title: "SurgeTicket — High-Concurrency Event Ticketing Platform",
    role: "Lead Database & Concurrency Architect",
    period: "2026",
    status: "In Progress",
    category: "Full-Stack & Concurrency",
    description:
      "Architecting backend data integrity, atomic seat-hold locks, and transaction-safe checkout workflows to eliminate double-booking under peak traffic surges.",
    highlights: [
      "Atomic Redis-backed seat holds with deterministic TTL expiration",
      "ACID-compliant PostgreSQL checkout transactions preventing overselling",
      "Designed for burst traffic spikes with zero double-booking guarantees",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Vercel", "Git"],
    metrics: "0 Double-Bookings Target • Atomic Lock Engine",
    featured: true,
    hasConcurrencySim: true,
  },
  {
    id: "service-ordering-platform",
    title: "Digital Marketing & Online Service Ordering Platform",
    role: "Full-Stack Developer",
    period: "2026",
    status: "Deployed",
    category: "Full-Stack & Concurrency",
    description:
      "Developed and deployed an interactive online ordering web app on Vercel allowing clients to configure and order web development, hosting, and Meta ad packages with automated intake workflows.",
    highlights: [
      "Interactive package configurator for web dev, hosting, and Meta ads",
      "Automated client intake workflow reducing manual onboarding friction",
      "Deployed with production CI/CD pipeline on Vercel",
    ],
    stack: ["React", "Next.js", "JavaScript (ES6+)", "CSS3", "Vercel"],
    metrics: "Production Vercel Deployment",
  },
  {
    id: "crudbase",
    title: "CRUDbase Application",
    role: "Full-Stack Developer",
    period: "2025",
    status: "Open Source",
    category: "Full-Stack & Concurrency",
    description:
      "Open-source full-stack CRUD application demonstrating structured database operations, clean REST API architecture, and modular state management.",
    highlights: [
      "Clean separation between API routes, validation, and data layer",
      "Structured CRUD lifecycle with predictable error handling",
    ],
    stack: ["JavaScript", "Node.js", "REST API", "Database CRUD", "Git"],
    githubUrl: "https://github.com/iamabdulrafey-005/crudbase-application",
    metrics: "Open-Source GitHub Repository",
  },
  {
    id: "dbms-os-lab",
    title: "Database & Operating Systems Academic Implementations",
    role: "Systems & Backend Developer",
    period: "2025",
    status: "Academic",
    category: "Systems & Core CS",
    description:
      "Normalized relational schemas, complex SQL queries, and transaction constraints paired with OS scheduling, process synchronization, and memory allocation simulations.",
    highlights: [
      "3NF/BCNF relational database normalization & multi-join SQL queries",
      "CPU scheduling, synchronization primitives, and memory allocation sims",
    ],
    stack: ["PostgreSQL", "SQL", "C++", "C"],
    metrics: "DBMS + OS Core Implementations",
  },
  {
    id: "java-oop-hangman",
    title: "Interactive Hangman Game & Java OOP Suite",
    role: "Java Developer",
    period: "2025",
    status: "Completed",
    category: "Systems & Core CS",
    description:
      "Event-driven Java Swing GUI applying object-oriented design principles (encapsulation, inheritance, polymorphism) with persistent file-based score and dictionary tracking.",
    highlights: [
      "Modular OOP class hierarchy with clean Swing event listeners",
      "Persistent file-based high-score and word dictionary engine",
    ],
    stack: ["Java", "Swing", "OOP", "File Handling"],
    metrics: "Event-Driven Desktop GUI",
  },
  {
    id: "cpp-record-system",
    title: "C++ File-Based Record Management System",
    role: "C++ Developer",
    period: "2024",
    status: "Completed",
    category: "Systems & Core CS",
    description:
      "Console-based persistent CRUD system engineered using sequential and binary file handling (`fstream`) with structured record indexing.",
    highlights: [
      "Binary and sequential record I/O via C++ fstream",
      "Create, search, update, and delete workflows without external DB",
    ],
    stack: ["C++", "fstream", "DSA"],
    metrics: "Binary & Sequential File I/O",
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "qu-bscs",
    type: "education",
    title: "Bachelor of Science in Computer Science (BSCS)",
    organization: "Qarshi University",
    location: "Lahore, Pakistan",
    period: "2024 – June 2028 (Expected)",
    badge: "5th Semester • Medium: English",
    details: [
      "Pursuing rigorous undergraduate CS curriculum with focus on systems programming, databases, and full-stack software engineering.",
      "Core Coursework: Web Technologies, Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Management Systems (DBMS), Operating Systems, Computer Networking.",
    ],
    tags: [
      "Web Technologies",
      "DSA",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networking",
    ],
  },
  {
    id: "shopify-manager",
    type: "experience",
    title: "Shopify Store Manager & E-Commerce Specialist",
    organization: "Commercial Brand Operations",
    location: "Lahore / Remote",
    period: "2023 – Present",
    badge: "+40% Engagement • Live Ops",
    details: [
      "Managed end-to-end Shopify storefront operations, custom theme refinements, catalog architecture, and inventory workflows for live commercial brands.",
      "Boosted social media engagement by 40% through targeted On-Page SEO optimization and structured digital marketing campaigns.",
    ],
    tags: [
      "Shopify Administration",
      "On-Page SEO",
      "Catalog Architecture",
      "Digital Campaigns",
    ],
  },
  {
    id: "punjab-college-ics",
    type: "education",
    title: "Intermediate in Computer Science (ICS)",
    organization: "Punjab College",
    location: "Lahore, Pakistan",
    period: "2022 – 2024",
    badge: "Pre-University CS Track",
    details: [
      "Completed foundational computer science, mathematics, and programming studies prior to entering undergraduate CS.",
    ],
    tags: ["Computer Science", "Mathematics", "Programming Fundamentals"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "google-cybersecurity",
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    platform: "Coursera",
    issued: "Oct 2026",
    verifyId: "ZIE8KEN3BPHX",
    verifyUrl: "https://coursera.org/verify/ZIE8KEN3BPHX",
    focus: "Security principles, risk assessment, and threat defense fundamentals",
  },
  {
    id: "google-intro-ai",
    title: "Introduction to AI",
    issuer: "Google",
    platform: "Coursera",
    issued: "Oct 2026",
    verifyId: "EWZ2GR2QZ76Y",
    verifyUrl: "https://coursera.org/verify/EWZ2GR2QZ76Y",
    focus: "Foundational machine learning concepts, responsible AI, and real-world applications",
  },
  {
    id: "google-ai-productivity",
    title: "Maximize Productivity With AI Tools",
    issuer: "Google",
    platform: "Coursera",
    issued: "Oct 2026",
    verifyId: "PEYPWXTHDX0W",
    verifyUrl: "https://coursera.org/verify/PEYPWXTHDX0W",
    focus: "Prompt engineering, AI-assisted engineering acceleration, and workflow automation",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend & Web",
    items: [
      "React",
      "Next.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Responsive UI Design",
    ],
  },
  {
    category: "Backend & Databases",
    items: [
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "REST APIs",
      "Relational SQL",
    ],
  },
  {
    category: "Languages & Core CS",
    items: [
      "Java (OOP, Swing)",
      "C++",
      "C",
      "Data Structures & Algorithms (DSA)",
      "OS Concepts",
    ],
  },
  {
    category: "DevOps & Collaboration",
    items: [
      "Git",
      "GitHub",
      "Vercel (CI/CD)",
      "Trello (Agile)",
      "VS Code",
      "XAMPP",
    ],
  },
  {
    category: "AI & E-Commerce",
    items: [
      "AI-Assisted Engineering (Antigravity, Claude, Gemini)",
      "Shopify Administration",
      "On-Page SEO",
    ],
  },
  {
    category: "Languages",
    items: ["English (Fluent / Medium of Instruction)", "Urdu (Native)"],
  },
];

export const MARQUEE_ROW_ONE = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "Express",
  "MongoDB",
  "REST APIs",
  "Vercel CI/CD",
];

export const MARQUEE_ROW_TWO = [
  "C++",
  "C",
  "Java OOP",
  "Data Structures & Algorithms",
  "Operating Systems",
  "Relational SQL",
  "Git & GitHub",
  "Shopify Ops",
  "AI-Assisted Engineering",
  "On-Page SEO",
];
