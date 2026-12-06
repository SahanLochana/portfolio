import type { StaticImageData } from "next/image";
import dockerCertificateImg from "@/assets/certificate_imgs/docker_certificate.jpeg";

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

export type SkillCategory =
  | "MOBILE"
  | "WEB & BACKEND"
  | "DATA & CLOUD"
  | "TOOLS";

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

export interface Certificate {
  number: string;
  title: string;
  category: string;
  issuer: string;
  date: string;
  skills: string[];
  image: StaticImageData;
  credentialId?: string;
  credentialUrl?: string;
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
  title: "Sahan Lochana | Flutter Developer",
  description:
    "Portfolio of Sahan Lochana, a Flutter developer studying BSc (Hons) in Computing and Information Systems at Sabaragamuwa University of Sri Lanka. Builds offline-first mobile apps and full-stack systems.",
  url: "https://sahanlochana.dev",
};

export const navLinks: NavLink[] = [
  { number: "01", label: "About", href: "#about" },
  { number: "02", label: "Skills", href: "#skills" },
  { number: "03", label: "Projects", href: "#projects" },
  { number: "04", label: "Certificates", href: "#certificates" },
  { number: "05", label: "Contact", href: "#contact" },
];

export const heroData = {
  eyebrow: "PORTFOLIO",
  badge: "FLUTTER DEVELOPER",
  badges: [
    { label: "Flutter Developer", tone: "gold" as const },
    { label: "Full-Stack Developer", tone: "cyan" as const },
    { label: "Backend Developer", tone: "crimson" as const },
  ],
  title: "SAHAN LOCHANA",
  tagline:
    "I build Flutter apps that work offline, and the backends behind them. Looking for a Flutter intern role.",
  focusCard: {
    label: "FOCUS",
    roles: ["Flutter Developer", "Backend Developer", "Web Developer"],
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
    degree: "BSc (Hons) Computing and Information Systems",
    location: "Sri Lanka",
    coreFocus: [
      {
        area: "Mobile Development",
        detail: "Flutter, Dart & BLoC apps",
        tier: "Primary",
      },
      {
        area: "Backend Systems",
        detail: "FastAPI, REST APIs & WebSockets",
        tier: "Core",
      },
      {
        area: "Full-Stack Web",
        detail: "Next.js, React & Tailwind CSS",
        tier: "Core",
      },
      {
        area: "Databases & Cloud",
        detail: "SQLite, Firestore, MongoDB & MySQL",
        tier: "Core",
      },
    ] satisfies CoreFocusItem[],
  },
};

export const aboutData = {
  sectionNumber: "01",
  sectionTitle: "About Me",
  badge: "INTRODUCTION",
  headline: "I build software across the stack: mobile, web and backend.",
  paragraphs: [
    "I'm Sahan Lochana. I study BSc (Hons) in Computing and Information Systems at Sabaragamuwa University of Sri Lanka, and I build mobile apps, web apps and backend APIs.",
    "I like working on every part of an app: the interface, the API and the database. I use Flutter for mobile, Next.js for web, and FastAPI or Firebase for the backend. I also care about offline support, role-based access and real-time updates.",
    "I like taking a real problem and turning it into a simple app that works. I'm looking for an internship where I can work in a team, learn from experienced engineers and help ship apps people use.",
  ],
};

export const skillCategories: Array<"ALL" | SkillCategory> = [
  "ALL",
  "MOBILE",
  "WEB & BACKEND",
  "DATA & CLOUD",
  "TOOLS",
];

export const skills: Skill[] = [
  { name: "Flutter", category: "MOBILE" },
  { name: "Dart", category: "MOBILE" },

  { name: "JavaScript", category: "WEB & BACKEND" },
  { name: "Next.js", category: "WEB & BACKEND" },
  { name: "React", category: "WEB & BACKEND" },
  { name: "Python", category: "WEB & BACKEND" },
  { name: "FastAPI", category: "WEB & BACKEND" },
  { name: "Java", category: "WEB & BACKEND" },

  { name: "SQLite", category: "DATA & CLOUD" },
  { name: "MongoDB", category: "DATA & CLOUD" },
  { name: "MySQL", category: "DATA & CLOUD" },
  { name: "Firebase", category: "DATA & CLOUD" },

  { name: "Figma", category: "TOOLS" },
  { name: "Postman", category: "TOOLS" },
  { name: "Docker", category: "TOOLS" },
];

export const projectsData = {
  sectionNumber: "03",
  sectionTitle: "Projects",
  subtitle: "Three apps I built, from a solo Flutter app to a group capstone.",
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Vault",
    category: "MOBILE",
    description:
      "Personal finance app that tracks money across In Hand and In Bank wallets, with deposits and transfers. Works offline with SQLite. Has monthly pie chart breakdowns, budget limits and daily reminders. Still in progress.",
    stack: ["Flutter", "BLoC", "SQLite"],
    githubUrl: "https://github.com/SahanLochana/vault-money-manager-app",
    demoUrl: "",
  },
  {
    number: "02",
    title: "CIS UniXCloud",
    category: "MOBILE",
    description:
      "Flutter app where students view, download and cache lecture notes, slides and recordings, sorted by module and semester. Has a PDF viewer and an admin board where approved contributors upload files.",
    stack: ["Flutter", "Firebase Auth", "Firestore", "Storage"],
    githubUrl: "https://github.com/SahanLochana/CIS_UnixCloud",
    demoUrl: "",
  },
  {
    number: "03",
    title: "HallSync",
    category: "FULL-STACK",
    description:
      "Group capstone for lecture hall scheduling, used by students, lecturers and admins. I did the UI/UX, the admin dashboard, the FastAPI backend, MongoDB and deployment. It catches timetable clashes to stop double booking.",
    stack: ["Next.js", "FastAPI", "MongoDB", "Flutter","JWT"],
    githubUrl: "https://github.com/SahanLochana/Hallsync",
    demoUrl: "",
  },
];

export const certificatesData = {
  sectionNumber: "04",
  sectionTitle: "Certificates",
  subtitle: "Verified courses and professional credentials.",
};

export const certificates: Certificate[] = [
  {
    number: "01",
    title: "Docker Foundations Professional Certificate",
    category: "DEVOPS",
    issuer: "LinkedIn Learning · Docker",
    date: "Dec 2026",
    skills: ["Containerization", "Docker Products"],
    image: dockerCertificateImg,
    credentialId:
      "5e502fc6a299670efedf64c8a94f8d40f607f7cda7913f10fb750fb3f6225322",
    credentialUrl:
      "https://www.linkedin.com/learning/certificates/5e502fc6a299670efedf64c8a94f8d40f607f7cda7913f10fb750fb3f6225322?trk=share_certificate",
  },
];

export const contactData = {
  sectionNumber: "05",
  sectionTitle: "Contact",
  intro:
    "I'm looking for a Flutter intern role. If you have an opening, or a project you want help with, send me a message.",
  links: {
    email: "w.sahanlochana@gmail.com",
    githubLabel: "github.com/SahanLochana",
    githubUrl: "https://github.com/SahanLochana",
    linkedinLabel: "linkedin.com/in/sahanlochana",
    linkedinUrl: "https://www.linkedin.com/in/sahan-lochana",
  } satisfies ContactInfo,
};

/* Not rendered by any component yet. Add an Education section later if you want it. */

export const educationData = [
  {
    title: "BSc (Hons) in Computing and Information Systems",
    place: "Sabaragamuwa University of Sri Lanka",
    period: "2024 - Present",
  },
  {
    title: "G.C.E. Advanced Level, Physical Science Stream",
    place: "Am/D.S. Senanayaka National College, Ampara",
    period: "2019 - 2022",
  },
];

export const awardsData = [
  { title: "Certificate of Participation, AITHON", issuer: "Hemas", year: "2026" },
];

export const volunteeringData = [
  "Volunteering Member, Leo Club of Sabaragamuwa University of Sri Lanka",
  "Volunteering Member, IEEE WIE Affinity Group of Sabaragamuwa University of Sri Lanka",
];