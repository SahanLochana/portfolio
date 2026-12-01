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
  category: SkillCategory;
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
};

export const skillCategories: Array<"ALL" | SkillCategory> = [
  "ALL",
  "MOBILE",
  "WEB & BACKEND",
  "DATA & CLOUD",
];

export const skills: Skill[] = [
  { name: "Flutter", category: "MOBILE" },
  { name: "Dart", category: "MOBILE" },
  { name: "Python", category: "WEB & BACKEND" },
  { name: "JavaScript", category: "WEB & BACKEND" },
  { name: "FastAPI", category: "WEB & BACKEND" },
  { name: "Next.js", category: "WEB & BACKEND" },
  { name: "MongoDB", category: "DATA & CLOUD" },
  { name: "MySQL", category: "DATA & CLOUD" },
  { name: "Firebase", category: "DATA & CLOUD" },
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
  {
    number: "04",
    title: "EventHub",
    category: "MOBILE",
    description:
      "Event management system for seamless event planning, ticketing, and promotion.",
    stack: ["Flutter", "Dart", "Firebase"],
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
