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
  featured?: boolean;
  hasConcurrencySim?: boolean;
}

export interface MilestoneItem {
  year: string;
  title: string;
  detail: string;
}

export interface SkillGroupDetailed {
  id: string;
  label: string;
  skills: { name: string; level: number; note: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  coursework: string[];
  notes: string;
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

export const PROFILE = {
  name: "Abdul Rafay",
  shortRole: "5th-Semester BSCS Student | Full-Stack & Systems Developer",
  headlineRole:
    "5th-Semester BS Computer Science (BSCS) Student | Full-Stack & Systems Developer",
  location: "Lahore, Pakistan",
  availabilityBadge:
    "Available for 2027 International Research & SWE Internships",
  bio: "Results-driven 5th-semester Bachelor of Science in Computer Science (BSCS) student at Qarshi University, Lahore. Strong foundation across systems programming, object-oriented design, database architecture, and modern full-stack web engineering using React, Next.js, Node.js, Java, and C++. Experienced in architecting high-concurrency backends and shipping production web platforms using Git, GitHub, Vercel, and AI-assisted workflows (Claude, Gemini, Antigravity), backed by live e-commerce operations experience.",
  typewriterRoles: [
    "Full-Stack Systems Developer",
    "High-Concurrency Backend Architect",
    "AI-Assisted Software Engineer",
    "CS Undergraduate Researcher",
  ],
  heroStats: [
    { value: "5th Sem", label: "BSCS @ Qarshi Univ" },
    { value: "6+", label: "CS & Full-Stack Projects" },
    { value: "3×", label: "Google Verified Certs" },
    { value: "+40%", label: "Live E-Commerce Growth" },
  ],
  profileTable: [
    { label: "Name", value: "Abdul Rafay" },
    { label: "Degree", value: "B.S. Computer Science (5th Semester)" },
    { label: "University", value: "Qarshi University, Lahore" },
    { label: "Location", value: "Lahore, Pakistan" },
    { label: "Medium of Instruction", value: "English (Fluent) • Urdu (Native)" },
    { label: "Status", value: "Open to 2027 Int'l Research & SWE Internships" },
  ],
  contact: {
    email: "iamabdulrafayy@gmail.com",
    universityEmail: "24l-0043@qu.edu.pk",
    phone: "+92 318 4504766",
    whatsapp: "https://wa.me/923184504766",
    github: "https://github.com/iamabdulrafey-005",
    linkedin: "https://www.linkedin.com/in/abdul-rafay2005",
    avatarPath: "/avatar.jpg",
    cvPath: "/Abdul_Rafay_CV.pdf",
  },
} as const;

export const MILESTONES: MilestoneItem[] = [
  {
    year: "2022",
    title: "ICS — Punjab College",
    detail: "Started Intermediate in Computer Science in Lahore, building early programming & math foundations.",
  },
  {
    year: "2023",
    title: "Shopify & SEO Ops",
    detail: "Managed commercial Shopify storefronts, driving +40% social engagement via On-Page SEO & campaigns.",
  },
  {
    year: "2024",
    title: "BSCS — Qarshi Univ",
    detail: "Entered B.S. Computer Science & built C++ binary/sequential fstream record management systems.",
  },
  {
    year: "2025",
    title: "OS, DBMS & Java OOP",
    detail: "Implemented normalized PostgreSQL schemas, OS scheduling/sync sims, and Java Swing OOP suite.",
  },
  {
    year: "2026",
    title: "SurgeTicket & Google Certs",
    detail: "Architected SurgeTicket atomic seat locks, Vercel ordering app, & earned 3 Google Coursera certs.",
  },
  {
    year: "2027",
    title: "Int'l Research Goal",
    detail: "Targeting global university research placements and software engineering internships.",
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
      "Atomic Redis-backed seat holds (SET NX) with deterministic TTL expiration",
      "ACID-compliant PostgreSQL checkout transactions preventing overselling",
      "Designed for burst traffic spikes with zero double-booking guarantees",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Vercel", "Git"],
    metrics: "0 Double-Bookings Target • 24-Seat Atomic Lab",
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
      "Deployed interactive web app on Vercel allowing clients to configure and order web development, hosting, and Meta ad packages with automated intake workflows.",
    highlights: [
      "Interactive package configurator for web dev, hosting, and Meta ads",
      "Automated client intake workflow streamlining service onboarding",
      "Production CI/CD deployment pipeline on Vercel",
    ],
    stack: ["React", "Next.js", "JavaScript (ES6+)", "CSS3", "Vercel"],
    metrics: "Live Production Vercel App",
  },
  {
    id: "crudbase",
    title: "CRUDbase Application",
    role: "Full-Stack Developer",
    period: "2025",
    status: "Open Source",
    category: "Full-Stack & Concurrency",
    description:
      "Open-source full-stack CRUD app demonstrating structured database operations and clean REST API design.",
    highlights: [
      "Clean separation between API endpoints, validation, and persistence layer",
      "Structured CRUD lifecycle with predictable REST responses",
    ],
    stack: ["JavaScript", "Node.js", "REST API", "Database CRUD", "Git"],
    githubUrl: "https://github.com/iamabdulrafey-005/crudbase-application",
    metrics: "Open-Source GitHub Repo",
  },
  {
    id: "dbms-os-lab",
    title: "Database & Operating Systems Academic Implementations",
    role: "Systems Developer",
    period: "2025",
    status: "Academic",
    category: "Systems & Core CS",
    description:
      "Normalized relational SQL schemas, transaction constraints, plus OS CPU scheduling, process synchronization, and memory allocation simulations.",
    highlights: [
      "Relational normalization (3NF/BCNF) and multi-join PostgreSQL queries",
      "OS CPU scheduling algorithms, synchronization locks, and memory allocation",
    ],
    stack: ["PostgreSQL", "SQL", "C++", "C"],
    metrics: "DBMS + OS Core Systems",
  },
  {
    id: "java-oop-hangman",
    title: "Interactive Hangman Game & Java OOP Suite",
    role: "Java Developer",
    period: "2025",
    status: "Completed",
    category: "Systems & Core CS",
    description:
      "Event-driven Java Swing GUI applying OOP principles (encapsulation, inheritance, polymorphism) with persistent file-based score/dictionary tracking.",
    highlights: [
      "Object-oriented class hierarchy applying inheritance & polymorphism",
      "Persistent file-based high-score and dictionary engine",
    ],
    stack: ["Java", "Swing", "OOP", "File Handling"],
    metrics: "Playable Web Tribute in Arcade",
  },
  {
    id: "cpp-record-system",
    title: "C++ File-Based Record Management System",
    role: "C++ Developer",
    period: "2024",
    status: "Completed",
    category: "Systems & Core CS",
    description:
      "Console-based persistent CRUD engine using sequential and binary file handling (fstream).",
    highlights: [
      "Sequential & binary file persistence using C++ fstream",
      "Structured record indexing, lookup, update, and deletion",
    ],
    stack: ["C++", "fstream", "DSA"],
    metrics: "Binary & Sequential File I/O",
  },
];

export const SKILL_GROUPS: SkillGroupDetailed[] = [
  {
    id: "fullstack",
    label: "Full-Stack Web",
    skills: [
      { name: "React", level: 92, note: "Hooks, component architecture & state" },
      { name: "Next.js (App Router)", level: 90, note: "SSR, dynamic imports & routing" },
      { name: "JavaScript (ES6+)", level: 90, note: "Async patterns & modular UI logic" },
      { name: "Tailwind CSS", level: 92, note: "Responsive dark-luxury systems" },
      { name: "HTML5 & CSS3", level: 94, note: "Semantic markup & GPU animations" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Databases",
    skills: [
      { name: "PostgreSQL & Relational SQL", level: 88, note: "ACID transactions & 3NF schemas" },
      { name: "Node.js & Express", level: 86, note: "REST APIs & middleware pipelines" },
      { name: "Redis", level: 82, note: "Atomic seat-hold locks & TTL caching" },
      { name: "MongoDB", level: 80, note: "Document schemas & CRUD operations" },
      { name: "REST API Architecture", level: 88, note: "Idempotent & concurrency-safe endpoints" },
    ],
  },
  {
    id: "corecs",
    label: "Core CS & Languages",
    skills: [
      { name: "C++", level: 88, note: "DSA, binary/sequential fstream & systems" },
      { name: "Java (OOP & Swing)", level: 86, note: "Encapsulation, inheritance & event GUIs" },
      { name: "C", level: 82, note: "Pointers, memory allocation & OS labs" },
      { name: "Data Structures & Algorithms", level: 86, note: "Trees, graphs, sorting & indexing" },
      { name: "Operating Systems Concepts", level: 84, note: "CPU scheduling & synchronization" },
    ],
  },
  {
    id: "devops-ai",
    label: "DevOps & AI Tools",
    skills: [
      { name: "Git & GitHub", level: 90, note: "Branching, PRs & open-source workflows" },
      { name: "Vercel (CI/CD)", level: 90, note: "Zero-downtime preview & prod deploys" },
      { name: "AI-Assisted Engineering", level: 93, note: "Antigravity, Claude & Gemini workflows" },
      { name: "Trello (Agile)", level: 85, note: "Sprint boards & task coordination" },
    ],
  },
  {
    id: "ecommerce",
    label: "E-Commerce & SEO",
    skills: [
      { name: "Shopify Store Administration", level: 92, note: "Themes, catalog & inventory ops" },
      { name: "On-Page SEO", level: 88, note: "Metadata, indexing & organic visibility" },
      { name: "Digital Campaigns", level: 86, note: "+40% social engagement growth" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "surgeticket-arch",
    role: "Lead Database & Concurrency Architect",
    organization: "SurgeTicket Platform",
    location: "Lahore, Pakistan",
    period: "2026 – Present",
    badge: "High-Concurrency Systems",
    bullets: [
      "Architecting atomic seat-hold locking via Redis and ACID-compliant PostgreSQL transactions to eliminate double-bookings under burst ticket demand.",
      "Designing Next.js & Node.js checkout workflows engineered for deterministic contention handling and clean failure recovery.",
    ],
    tags: ["Next.js", "Node.js", "PostgreSQL", "Redis", "Vercel", "Git"],
  },
  {
    id: "shopify-manager",
    role: "Shopify Store Manager & E-Commerce Specialist",
    organization: "Live Commercial Brand Operations",
    location: "Lahore / Remote",
    period: "2023 – Present",
    badge: "+40% Social Engagement",
    bullets: [
      "Managed end-to-end Shopify storefront operations, custom theme refinements, catalog architecture, and inventory workflows for live commercial brands.",
      "Boosted social media engagement by 40% through targeted On-Page SEO optimization and structured digital marketing campaigns.",
    ],
    tags: ["Shopify Administration", "On-Page SEO", "Catalog Ops", "Digital Campaigns"],
  },
];

export const EDUCATIONS: EducationItem[] = [
  {
    id: "qu-bscs",
    degree: "Bachelor of Science in Computer Science (BSCS)",
    institution: "Qarshi University",
    location: "Lahore, Pakistan",
    period: "2024 – June 2028 (Expected)",
    status: "Currently 5th Semester • Medium of Instruction: English",
    coursework: [
      "Web Technologies",
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems (DBMS)",
      "Operating Systems",
      "Computer Networking",
    ],
    notes:
      "Focusing on systems programming, database concurrency, and full-stack software engineering for 2027 international research placements.",
  },
  {
    id: "punjab-ics",
    degree: "Intermediate in Computer Science (ICS)",
    institution: "Punjab College",
    location: "Lahore, Pakistan",
    period: "2022 – 2024",
    status: "Pre-University Computer Science Track",
    coursework: ["Computer Science", "Mathematics", "Programming Fundamentals"],
    notes: "Built strong quantitative and foundational programming discipline prior to BSCS.",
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

export const MARQUEE_ROW_ONE = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Vercel CI/CD",
];

export const MARQUEE_ROW_TWO = [
  "C++",
  "C",
  "Java (OOP & Swing)",
  "Data Structures & Algorithms",
  "Operating Systems",
  "Relational SQL",
  "Git & GitHub",
  "Shopify Ops",
  "Antigravity / Claude / Gemini",
  "On-Page SEO",
];
