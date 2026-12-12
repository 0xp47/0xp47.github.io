import projectsData from "./projects.json";
import githubStats from "./github-stats.json";
import certificationsData from "./certifications.json";
import { getProjectDetail, type ProjectStatus } from "./project-details";

export interface EnrichedProject {
  name: string;
  displayName: string;
  status: ProjectStatus;
  category: string;
  description: string;
  overview?: string;
  problem?: string;
  highlights?: string[];
  stack: string[];
  github?: string;
  live?: string;
  isPrivate?: boolean;
  readme?: string;
  createdAt?: string;
  updatedAt?: string;
  stars?: number;
  latestCommit?: {
    message: string;
    date?: string;
    sha?: string;
  };
}

export const profile = {
  name: "Jay Patrick Cano",
  handle: "0xp47",
  title: "Software Developer",
  roles: ["Software Developer", "Independent Builder", "Open-Source Maintainer"],
  location: "Maasin City, Southern Leyte, Philippines",
  shortLocation: "Maasin City, Philippines",
  email: "hello@jaypatrickcano.dev",
  github: "https://github.com/0xp47",
  linkedin: "https://www.linkedin.com/in/0xp47",
  instagram: "https://www.instagram.com/0xp47",
  facebook: "https://www.facebook.com/0xp47",
  credly: "https://www.credly.com/users/0xp47/badges",
  anthropic: "https://anthropic.skilljar.com/",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Interests", href: "#interests" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Experience", href: "#experience" },
  { label: "Certs", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: githubStats.totalProjects, suffix: "+", label: "Projects Built" },
  { value: githubStats.publicRepos, suffix: "+", label: "Public Repos" },
  { value: githubStats.totalStars, suffix: "+", label: "GitHub Stars" },
];

export const sectionMeta = {
  about: {
    eyebrow: "About",
    title: "How I work and what I am learning.",
  },
  interests: {
    eyebrow: "What I Build",
    title: "Areas of software I enjoy working in.",
  },
  projects: {
    eyebrow: "Projects",
    title: "Selected software, tools, and experiments.",
  },
  blog: {
    eyebrow: "Blog",
    title: "Notes on building, learning, and technology.",
  },
  experience: {
    eyebrow: "Experience",
    title: "Initiatives and background.",
  },
  certifications: {
    eyebrow: "Certifications",
    title: "Verified credentials from Anthropic and Cisco.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Find me around the internet.",
  },
};

export const heroHeadline = {
  line1: "Building software,",
  line2: "exploring ideas.",
};

export const heroDescription =
  "Jay Patrick Cano (0xp47), a software developer in the Philippines. This site collects the apps, tools, and experiments built along the way.";

export const heroAboutSegment =
  "Focused on writing clear software and studying how practical ideas grow into useful products.";

export const heroWorkSegment =
  "Web apps, mobile utilities, and smaller technical experiments built from scratch.";

export const aboutDescription =
  "Most of my learning happens by building. Picking up a new tool, running into an everyday problem, and turning a rough idea into working software is how nearly everything on this site started.\n\nCode is only part of the picture. Studying business and entrepreneurship helps me understand why people adopt certain tools, what makes an idea worth pursuing, and how products sustain themselves. Still early in that study, with the long-term goal of building independent software products and ventures.";

export const aboutHighlights = [
  {
    title: "Independent Projects",
    description:
      "Designing and shipping applications from start to finish to test ideas and sharpen engineering habits.",
    icon: "Terminal",
  },
  {
    title: "GroundZero Community",
    description:
      "An open-source group started with peers to share notes, review code, and build projects in public.",
    icon: "GitMerge",
  },
  {
    title: "Product & Business Study",
    description:
      "Learning business fundamentals and product thinking alongside code to prepare for future software ventures.",
    icon: "Briefcase",
  },
];

export const developmentInterests = [
  {
    title: "Web Applications",
    description:
      "Interactive interfaces and full web apps built for everyday workflows, study tools, and campus systems.",
    icon: "Globe",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    title: "Mobile Applications",
    description:
      "Phone apps built with React Native and Expo for tasks that belong in a pocket rather than a browser.",
    icon: "Smartphone",
    tags: ["React Native", "Expo", "Android", "Offline"],
  },
  {
    title: "Backend & Data",
    description:
      "APIs, relational databases, and local-first storage setups that keep application data structured and fast.",
    icon: "Server",
    tags: ["Node.js", "FastAPI", "PostgreSQL", "SQLite"],
  },
  {
    title: "Automation & Utilities",
    description:
      "Scripts and desktop utilities that handle repetitive tasks, file processing, and system recovery.",
    icon: "Cpu",
    tags: ["Python", "PowerShell", "CLI Tools", "Playwright"],
  },
  {
    title: "AI & Machine Learning",
    description:
      "Hands-on experiments with language models, computer vision, and practical AI integrations.",
    icon: "Terminal",
    tags: ["PyTorch", "Computer Vision", "LLM APIs", "Python"],
  },
  {
    title: "System Foundations",
    description:
      "Exploring clean code structure, Linux environments, authentication, and deployment workflows.",
    icon: "Briefcase",
    tags: ["Linux", "Docker", "GitHub Actions", "Architecture"],
  },
];

export const projects: EnrichedProject[] = projectsData.map((raw) => {
  const detail = getProjectDetail(raw.name);
  const isLive = Boolean(raw.live && !raw.live.includes("github.com"));
  const fallbackStatus: ProjectStatus = isLive ? "Active" : "Experimental";

  return {
    ...raw,
    displayName: detail?.displayName ?? raw.name,
    status: detail?.status ?? fallbackStatus,
    description:
      detail?.description ??
      (raw.description && raw.description !== "A project built by 0xp47."
        ? raw.description
        : "Software repository maintained on GitHub."),
    overview: detail?.overview,
    problem: detail?.problem,
    highlights: detail?.highlights,
  };
});

export const projectFilters = ["All", "Web", "Mobile", "Tool", "AI/ML"];

export const experience = [
  {
    company: "GroundZero Community",
    position: "Founder & Maintainer",
    duration: "2024 - Present",
    description:
      "Started a small open-source developer group where peers share resources, review code, and build practical software projects together.",
    tags: ["Open Source", "Community", "Collaboration"],
  },
  {
    company: "CodeTriad Solutions",
    position: "Co-Founder & Developer",
    duration: "2023 - Present",
    description:
      "Small collaborative group formed with peers to design web apps, test product ideas, and practice building complete software systems.",
    tags: ["Web Apps", "Next.js", "Product Design"],
  },
  {
    company: "Independent Development",
    position: "Software Developer",
    duration: "2020 - 2023",
    description:
      "Built web apps, mobile tools, and automation scripts across a range of early projects, learning how to take ideas from rough prototypes to working software.",
    tags: ["Web & Mobile", "APIs", "Automation"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Cloud",
    items: ["Docker", "AWS", "Vercel", "Edge Runtime"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Figma", "Linux"],
  },
];

export const contactDescription =
  "Always glad to hear from fellow developers, builders, or anyone curious about a project listed here.";

export const certifications = certificationsData;

export * from "./blog-posts";
