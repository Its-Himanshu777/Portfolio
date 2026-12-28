export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  duration: string;
  summary?: string;
}

export type SkillCategory = "Frontend" | "Backend & Data" | "DevOps & Tools";

export interface SkillItem {
  name: string;
  version: string;
  accent: string;
  iconKey:
    | "python"
    | "nextjs"
    | "react"
    | "typescript"
    | "javascript"
    | "nodejs"
    | "tailwindcss"
    | "axios"
    | "json"
    | "docker"
    | "postgresql"
    | "git"
    | "pnpm";
  category: SkillCategory;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  tools: string[];
  description: string;
  codeUrl: string;
  demoUrl?: string;
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  duration: string;
  score?: string;
  highlights?: string;
}

export interface BlogItem {
  id: string;
  title: string;
  publishedAt: string;
  readingTime: string;
  description: string;
  tag: string;
  url: string;
}

export const portfolioData = {
  owner: {
    name: "Himanshu Tripathi",
    brandName: "HIMANSHU TRIPATHI",
    initials: "HT",
    profileImage: "/me.png",
    designation: "Software Developer",
    headlinePrefix: "Hello,",
    headlineIntro: "This is",
    headlineMiddle: ", I'm a Professional",
    aboutTitle: "WHO I AM?",
    aboutDescription:
      "My name is Himanshu Tripathi. I am a professional and enthusiastic full-stack programmer in my daily life. I am a quick learner with a self-learning attitude. I love to learn and explore new technologies and am passionate about problem-solving. I love almost all stacks of web application development—from Next.js 16 and React 19 on the frontend to Axios API clients, Nodemailer SMTP services, and containerized Docker deployments.",
    email: "techimanshu07@gmail.com",
    phone: "+91 7800702218",
    location: "India",
    resumeUrl: "/api/resume",
    github: "https://github.com/Its-Himanshu777?tab=repositories",
    linkedin: "https://www.linkedin.com/in/himanshu-tripathi-660654198/",
    x: "https://x.com/himanshutripathi",
    devto: "https://dev.to/himanshutripathi",
  },
  coderProfile: {
    name: "Himanshu Tripathi",
    skills: [
      "Python",
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Tailwind CSS",
      "Axios",
      "JSON",
      "Docker",
      "PostgreSQL",
      "Git",
      "pnpm",
    ],
    hardWorker: true,
    quickLearner: true,
    problemSolver: true,
    minSkillsCount: 5,
  },
  experiences: [
    {
      id: "exp-1",
      title: "Software Developer",
      company: "Sutherland Global Services",
      duration: "(Jan 2025 - Present)",
    },
  ] as ExperienceItem[],
  skills: [
    {
      name: "Python",
      version: "3.x",
      accent: "#3776ab",
      iconKey: "python",
      category: "Backend & Data",
    },
    {
      name: "Next.js",
      version: "16.0.1",
      accent: "#ffffff",
      iconKey: "nextjs",
      category: "Frontend",
    },
    {
      name: "React",
      version: "19.2.0",
      accent: "#61dafb",
      iconKey: "react",
      category: "Frontend",
    },
    {
      name: "TypeScript",
      version: "5.x",
      accent: "#3178c6",
      iconKey: "typescript",
      category: "Frontend",
    },
    {
      name: "JavaScript",
      version: "ES2024",
      accent: "#f7df1e",
      iconKey: "javascript",
      category: "Frontend",
    },
    {
      name: "Node.js",
      version: "22 LTS",
      accent: "#5fa04e",
      iconKey: "nodejs",
      category: "Backend & Data",
    },
    {
      name: "Tailwind CSS",
      version: "4.x",
      accent: "#38bdf8",
      iconKey: "tailwindcss",
      category: "Frontend",
    },
    {
      name: "Axios",
      version: "Latest",
      accent: "#8b5cf6",
      iconKey: "axios",
      category: "Frontend",
    },
    {
      name: "JSON",
      version: "Schema / API",
      accent: "#f59e0b",
      iconKey: "json",
      category: "Backend & Data",
    },
    {
      name: "Docker",
      version: "Containers",
      accent: "#2496ed",
      iconKey: "docker",
      category: "DevOps & Tools",
    },
    {
      name: "PostgreSQL",
      version: "SQL DB",
      accent: "#4169e1",
      iconKey: "postgresql",
      category: "Backend & Data",
    },
    {
      name: "Git",
      version: "VCS",
      accent: "#f05032",
      iconKey: "git",
      category: "DevOps & Tools",
    },
    {
      name: "pnpm",
      version: "12.x",
      accent: "#f69220",
      iconKey: "pnpm",
      category: "DevOps & Tools",
    },
  ] satisfies SkillItem[],
  projects: [
    {
      id: "proj-1",
      name: "CloudPulse Telemetry Platform",
      role: "Full-Stack Developer",
      tools: ["Next.js 16", "React 19", "Tailwind CSS 4", "Axios", "Docker", "pnpm"],
      description:
        "Designed and built a containerized observability dashboard featuring streaming App Router pages, typed Axios polling clients with AbortController cleanup, and multi-stage Alpine Docker builds.",
      codeUrl: "https://github.com/Its-Himanshu777?tab=repositories",
      demoUrl: "#contact",
    },
    {
      id: "proj-2",
      name: "MailForge SMTP Relay Service",
      role: "Backend & API Engineer",
      tools: ["Next.js Route Handlers", "Nodemailer", "TypeScript", "Axios", "Docker"],
      description:
        "Implemented a resilient transactional email gateway using Nodemailer connection pooling, strict payload validation, HTML-escaped email templates, and automated /api/health container probes.",
      codeUrl: "https://github.com/Its-Himanshu777?tab=repositories",
      demoUrl: "#contact",
    },
    {
      id: "proj-3",
      name: "MotionCraft UI & Lottie Kit",
      role: "Frontend Architect",
      tools: ["React 19", "Tailwind CSS 4", "SASS", "Lottie", "TypeScript"],
      description:
        "Created an interactive component toolkit combining Tailwind v4 @theme tokens with modular SASS glow cards, infinite marquees, and dynamically loaded lottie-web vector animations.",
      codeUrl: "https://github.com/Its-Himanshu777?tab=repositories",
      demoUrl: "#skills",
    },
    {
      id: "proj-4",
      name: "DevDock Standalone Blueprint",
      role: "DevOps & Full-Stack Engineer",
      tools: ["Docker", "Next.js 16", "pnpm", "Node.js 22", "ESLint"],
      description:
        "Standardized reproducible full-stack deployments using BuildKit pnpm store caching, non-root Node.js runner containers, and Next.js standalone bundling.",
      codeUrl: "https://github.com/Its-Himanshu777?tab=repositories",
    },
  ] satisfies ProjectItem[],
  education: [
    {
      id: "edu-1",
      title: "Bachelor of Technology",
      institution: "AKTU University",
      duration: "2022 - 2025",
      score: "7.2 CGPA",
    },
  ] as EducationItem[],
  blogs: [
    {
      id: "blog-1",
      title: "Pairing Tailwind CSS v4 with Modular SASS in Next.js 16",
      publishedAt: "Dec 2026",
      readingTime: "5 min read",
      tag: "Frontend",
      description:
        "How to combine zero-runtime Tailwind v4 utility tokens with SCSS mixins for glow borders, marquees, and timeline geometry.",
      url: "#projects",
    },
    {
      id: "blog-2",
      title: "Production-Ready Nodemailer & Axios Contact Pipelines",
      publishedAt: "Nov 2026",
      readingTime: "4 min read",
      tag: "Backend",
      description:
        "Building safe Next.js Route Handlers with schema validation, HTML escaping, AbortController cancellation, and local preview fallback.",
      url: "#contact",
    },
    {
      id: "blog-3",
      title: "Multi-Stage Docker Builds for Next.js 16 and pnpm",
      publishedAt: "Oct 2026",
      readingTime: "6 min read",
      tag: "Docker",
      description:
        "Using standalone output, BuildKit pnpm cache mounts, and non-root Alpine users for fast, compact container deployments.",
      url: "#skills",
    },
  ] satisfies BlogItem[],
};
