export interface NavLink {
  number: string;
  label: string;
  href: string;
}

export interface CoreFocusItem {
  area: string;
  detail: string;
  tier: "Primary" | "Core";
}

export type SkillCategory = "MOBILE" | "WEB & BACKEND" | "DATA & CLOUD";

export interface Skill {
  name: string;
  tier: "Primary" | "Core";
  category: SkillCategory;
  summary: string;
}

export interface Project {
  number: string;
  title: string;
  category: "MOBILE" | "FULL-STACK";
  description: string;
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface ContactInfo {
  email: string;
  githubLabel: string;
  githubUrl: string;
  linkedinLabel: string;
  linkedinUrl: string;
}

export const siteConfig = {
  initials: "SL",
  brandName: "SAHAN // LOCHANA",
  fullName: "Sahan Lochana",
  statusText: "OPEN FOR WORK",
  title: "Sahan Lochana — Flutter & Full-Stack Developer",
  description:
    "Personal developer portfolio of Sahan Lochana, a Flutter and full-stack developer pursuing a BSc (Hons) in Computing & Information Systems at Sabaragamuwa University of Sri Lanka.",
  url: "https://sahanlochana.dev",
};

export const navLinks: NavLink[] = [
  { number: "01", label: "About", href: "#about" },
  { number: "02", label: "Skills", href: "#skills" },
  { number: "03", label: "Projects", href: "#projects" },
  { number: "04", label: "Contact", href: "#contact" },
];

export const heroData = {
  eyebrow: "PORTFOLIO",
  badge: "FLUTTER & FULL-STACK",
  badges: [
    { label: "Mobile Application Dev", tone: "gold" as const },
    { label: "Web Application Dev", tone: "cyan" as const },
    { label: "Backend Dev", tone: "crimson" as const },
  ],
  title: "SAHAN LOCHANA",
  tagline:
    "Flutter and full-stack developer building clean mobile apps and reliable web applications.",
  focusCard: {
    label: "FOCUS",
    roles: [
      "Mobile App Developer",
      "Backend Developer",
      "Web Developer",
    ],
  },
  primaryCta: {
    label: "VIEW PROJECTS",
    href: "#projects",
  },
  secondaryCta: {
    label: "CONTACT ME",
    href: "#contact",
  },
  profileCard: {
    label: "DEVELOPER PROFILE",
    name: "Sahan Lochana",
    degree: "BSc (Hons) Computing & Information Systems",
    location: "Sri Lanka",
    coreFocus: [
      {
        area: "Mobile Development",
        detail: "Flutter & Dart cross-platform apps",
        tier: "Primary",
      },
      {
        area: "Backend Systems",
        detail: "FastAPI & Python REST services",
        tier: "Core",
      },
      {
        area: "Full-Stack Web",
        detail: "Next.js, TypeScript & modern UI",
        tier: "Core",
      },
      {
        area: "Databases & Cloud",
        detail: "MongoDB, MySQL & Firebase",
        tier: "Core",
      },
    ] satisfies CoreFocusItem[],
  },
};

export const aboutData = {
  sectionNumber: "01",
  sectionTitle: "About Me",
  badge: "INTRODUCTION",
  headline: "Engineering practical mobile and web software with clarity and precision.",
  paragraphs: [
    "I am Sahan Lochana, a Flutter and full-stack developer pursuing a BSc (Hons) in Computing & Information Systems at Sabaragamuwa University of Sri Lanka.",
    "My work focuses on building practical mobile applications and dependable full-stack web systems—from personal finance tools to collaborative university platforms—with clean architecture, maintainable code, and responsive interfaces.",
  ],
  highlights: [
    { label: "DEGREE", value: "BSc (Hons) CIS" },
    { label: "PRIMARY STACK", value: "Flutter · Next.js · FastAPI" },
    { label: "AVAILABILITY", value: "Internships & Collaborations" },
  ],
};

export const skillCategories: Array<"ALL" | SkillCategory> = [
  "ALL",
  "MOBILE",
  "WEB & BACKEND",
  "DATA & CLOUD",
];

export const skills: Skill[] = [
  {
    name: "Flutter",
    tier: "Primary",
    category: "MOBILE",
    summary: "Cross-platform mobile interfaces with responsive layouts and state management.",
  },
  {
    name: "Dart",
    tier: "Primary",
    category: "MOBILE",
    summary: "Strongly typed client architecture and asynchronous mobile workflows.",
  },
  {
    name: "Python",
    tier: "Core",
    category: "WEB & BACKEND",
    summary: "Backend business logic, API development, and structured data processing.",
  },
  {
    name: "JavaScript",
    tier: "Core",
    category: "WEB & BACKEND",
    summary: "Interactive client-side scripting and modern full-stack web foundations.",
  },
  {
    name: "FastAPI",
    tier: "Core",
    category: "WEB & BACKEND",
    summary: "High-speed Python REST APIs with schema validation and OpenAPI docs.",
  },
  {
    name: "Next.js",
    tier: "Core",
    category: "WEB & BACKEND",
    summary: "App Router web applications with server rendering and clean routing.",
  },
  {
    name: "MongoDB",
    tier: "Core",
    category: "DATA & CLOUD",
    summary: "Flexible document schemas for academic and application data models.",
  },
  {
    name: "MySQL",
    tier: "Core",
    category: "DATA & CLOUD",
    summary: "Relational database design, constraints, and scheduling queries.",
  },
  {
    name: "Firebase",
    tier: "Core",
    category: "DATA & CLOUD",
    summary: "Authentication, cloud persistence, and real-time mobile synchronization.",
  },
];

export const projectsData = {
  sectionNumber: "03",
  sectionTitle: "Projects",
  subtitle: "Selected mobile and full-stack applications built to solve real problems.",
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Vault",
    category: "MOBILE",
    description:
      "Personal money manager mobile app built with Flutter to track expenses, organize budgets, and review spending habits.",
    stack: ["Flutter", "Dart", "Firebase"],
    githubUrl: "",
    demoUrl: "",
  },
  {
    number: "02",
    title: "CIS UniXCloud",
    category: "FULL-STACK",
    description:
      "Academic resource hub for Computing & Information Systems students to organize and access study materials in one place.",
    stack: ["Next.js", "FastAPI", "MongoDB"],
    githubUrl: "https://github.com/SahanLochana/CIS_UnixCloud",
    demoUrl: "",
  },
  {
    number: "03",
    title: "HallSync",
    category: "FULL-STACK",
    description:
      "Lecture hall and timetable management system to coordinate room availability and reduce scheduling conflicts.",
    stack: ["Next.js", "Python", "MySQL"],
    githubUrl: "",
    demoUrl: "",
  },
];

export const contactData = {
  sectionNumber: "04",
  sectionTitle: "Contact",
  intro:
    "Available for software engineering internships, freelance mobile or web projects, and technical collaborations.",
  links: {
    email: "w.sahanlochana@gmail.com",
    githubLabel: "github.com/SahanLochana",
    githubUrl: "https://github.com/SahanLochana",
    linkedinLabel: "linkedin.com/in/sahanlochana",
    linkedinUrl: "https://www.linkedin.com/in/SahanLochana",
  } satisfies ContactInfo,
};
