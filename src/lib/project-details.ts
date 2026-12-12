export type ProjectStatus = "Completed" | "Active" | "Experimental";

export interface ProjectDetailOverride {
  displayName: string;
  status: ProjectStatus;
  description: string;
  overview?: string;
  problem?: string;
  highlights?: string[];
}

/**
 * Curated plain-English descriptions and status tags keyed by lowercase GitHub repo name.
 * Kept separate from projects.json so automated GitHub syncs do not overwrite edited copy.
 */
export const PROJECT_DETAILS: Record<string, ProjectDetailOverride> = {
  tdrive: {
    displayName: "Tdrive",
    status: "Active",
    description:
      "A file storage web app for uploading files and sharing direct download links from a clean public page.",
    overview:
      "Built as a lightweight file sharing tool focused on fast uploads and straightforward public download pages without extra clutter.",
    problem:
      "Sharing files quickly often means dealing with bloated interfaces, sign-in walls, or slow previews.",
    highlights: [
      "Direct public share pages built around a single download action",
      "Simple file organization and link management",
      "Deployed as a live web application on Vercel",
    ],
  },
  "axiom-lms": {
    displayName: "Axiom LMS",
    status: "Active",
    description:
      "A learning management web app structured around computing degree programs, class sections, and curriculum mapping.",
    overview:
      "Designed to organize academic courses, BSIT and BSCS program tracks, student sections, and curriculum materials in one web interface.",
    problem:
      "Tracking curriculum requirements and course groupings across different student sections is easy to lose track of in scattered spreadsheets.",
    highlights: [
      "Program and section configuration for BSIT and BSCS tracks",
      "Curriculum mapping structured around coursework progression",
      "TypeScript web application deployed live",
    ],
  },
  "pos-and-inventory-system": {
    displayName: "POS & Inventory System",
    status: "Completed",
    description:
      "A local-first point-of-sale and stock tracking web app built to run across multiple terminals in a hardware retail store.",
    overview:
      "A multi-terminal checkout and inventory management app designed to operate over a local network with a shared SQLite database.",
    problem:
      "Small retail shops need reliable checkout and stock tracking even when internet connections are slow or unavailable.",
    highlights: [
      "Local network setup supporting multiple cashier terminals",
      "Real-time stock adjustments alongside checkout records",
      "Role separation for store operations and inventory updates",
    ],
  },
  lumora: {
    displayName: "Lumora",
    status: "Active",
    description:
      "A social media web app experimenting with short shareable links, media feeds, and synced video playback.",
    overview:
      "An ongoing social platform project exploring modern feed interactions, video playback behavior, and compact share URLs.",
    problem:
      "Exploring how social feeds coordinate media playback, short links, and responsive interactions across devices.",
    highlights: [
      "Dynamic short URL routes for sharing posts",
      "Synchronized global feed video playback",
      "Modular frontend and backend repositories",
    ],
  },
  "ccs-assistant": {
    displayName: "CCS Assistant",
    status: "Active",
    description:
      "A web assistant built to help college computing students look up department info and schedules quickly.",
    overview:
      "A mobile-friendly web interface built around student questions, campus routines, and department resources.",
    problem:
      "Students frequently look up the same schedule details and department notices scattered across different group chats.",
    highlights: [
      "Responsive navigation drawer designed for phone screens",
      "Focused interface for quick student lookups",
      "Deployed live for direct browser access",
    ],
  },
  "room-209": {
    displayName: "Room 209",
    status: "Active",
    description:
      "A web space with an admin portal created for organizing classroom details and group activities.",
    overview:
      "A small web application pairing a public interface with an administrative login area for managing room updates.",
    problem:
      "Keeping shared classroom information organized in one reachable web page rather than buried in chat messages.",
    highlights: [
      "Dedicated admin portal for managing content",
      "Clean authentication flow with safe login handling",
      "Hosted live for easy access from desktop or mobile",
    ],
  },
  "philnits-ip-exam": {
    displayName: "PhilNITS Reviewer",
    status: "Active",
    description:
      "An online exam reviewer for the PhilNITS IT Passport certification with cumulative study time tracking.",
    overview:
      "A study platform tailored for PhilNITS IT Passport preparation, tracking active study sessions across visits.",
    problem:
      "Preparing for technical certification exams is easier when practice questions and actual study time live in the same place.",
    highlights: [
      "Cumulative study timer that carries across sessions",
      "Idle detection and active exam indicators",
      "Responsive layout for reviewing on phones or laptops",
    ],
  },
  "ccsas-dashboard": {
    displayName: "CCSAS Dashboard",
    status: "Completed",
    description:
      "An administrative web dashboard for reviewing student attendance logs and event records.",
    overview:
      "The web portal paired with the College Club Attendance System, giving officers a central view of scanned attendance data.",
    problem:
      "Paper sign-in sheets for student events are slow to process and easy to misplace after large campus gatherings.",
    highlights: [
      "Centralized attendance review for student events",
      "Paired with the Android scanner app and core attendance system",
      "Deployed live for quick access during campus events",
    ],
  },
  "accurix-financial-system": {
    displayName: "Accurix Financial System",
    status: "Completed",
    description:
      "A double-entry accounting ledger built as both a desktop Java app and a web app for recording Philippine peso financial statements.",
    overview:
      "Developed as a team capstone project supporting journal entries, general ledgers, trial balances, income statements, and balance sheets over a shared MySQL database.",
    problem:
      "Demonstrating how strict double-entry bookkeeping rules can run consistently across both a native desktop interface and a browser app.",
    highlights: [
      "Balanced debit and credit checks in both the browser and the server",
      "Generates trial balances, income statements, and balance sheets in PHP",
      "Shared MySQL persistence powering desktop and web interfaces",
    ],
  },
  leafsense: {
    displayName: "LeafSense",
    status: "Experimental",
    description:
      "An agriculture app combining phone-based plant disease scanning with messaging and a grower marketplace.",
    overview:
      "A multi-part mobile and backend project exploring how computer vision models can help identify plant leaf issues from a phone camera.",
    problem:
      "Early plant disease identification often requires specialist knowledge that is not always immediately accessible in the field.",
    highlights: [
      "Mobile photo capture paired with YOLOv8 disease detection",
      "Companion chat server and grower marketplace concepts",
      "Cross-platform mobile setup built with React Native and Expo",
    ],
  },
  "leafsense-new": {
    displayName: "LeafSense Web",
    status: "Experimental",
    description:
      "An updated web workspace and admin panel iteration for the LeafSense agriculture project.",
    overview:
      "A TypeScript web codebase exploring a newer layout and administration surface for the LeafSense ecosystem.",
    highlights: [
      "Migrated admin interface and web surfaces",
      "Built in TypeScript as a follow-up to the original LeafSense workspace",
    ],
  },
  "hirehub-ph": {
    displayName: "HireHub PH",
    status: "Completed",
    description:
      "An online job board built with PHP and MySQL connecting job seekers and employers through role-based dashboards.",
    overview:
      "A classic server-rendered web application where employers post openings and applicants browse listings and manage applications.",
    problem:
      "Practicing multi-role web architecture, relational database design, and account workflows in a practical local job board format.",
    highlights: [
      "Separate account workflows for job seekers and employers",
      "MySQL database schema for listings and user profiles",
      "Responsive layout styled with Bootstrap",
    ],
  },
  "beauty-hub-ecommerce": {
    displayName: "Beauty Hub Storefront",
    status: "Completed",
    description:
      "An online cosmetics store built with a custom PHP MVC setup covering product search, cart checkout, and inventory management.",
    overview:
      "A full storefront and admin dashboard built without a heavy framework to practice routing, database models, sessions, and order management directly in PHP.",
    problem:
      "Understanding every layer of an online store by building the router, controllers, PDO database layer, and admin tools from scratch.",
    highlights: [
      "Customer storefront with catalog filtering, search, cart, and order history",
      "Admin panel for products, stock updates, barcode lookup, and orders",
      "Custom lightweight PHP MVC architecture backed by MariaDB",
    ],
  },
  "moe-llm-from-scratch": {
    displayName: "Sparse MoE LLM",
    status: "Experimental",
    description:
      "A from-scratch PyTorch implementation of a Sparse Mixture-of-Experts language model built to study modern AI architecture.",
    overview:
      "An educational deep-learning build implementing tokenizers, SwiGLU activations, RMSNorm, sparse expert routing, and a basic reasoning agent loop directly in PyTorch.",
    problem:
      "Reading about modern language model internals only goes so far; implementing the layers from scratch clarifies how each component behaves.",
    highlights: [
      "Sparse Mixture-of-Experts routing implemented in PyTorch",
      "Custom byte-level BPE tokenizer, SwiGLU, and RMSNorm blocks",
      "Includes a ReAct-style reasoning agent experiment",
    ],
  },
  nimji: {
    displayName: "Nimji",
    status: "Experimental",
    description:
      "A TypeScript client and command-line tool for multi-turn AI chat sessions, image tasks, and custom agent workflows.",
    overview:
      "A developer utility and library built to automate structured AI conversations, schedule parsing, and multimodal prompts from TypeScript.",
    highlights: [
      "Promise-based TypeScript API and CLI interface",
      "Supports multi-turn conversation state and file uploads",
      "Includes schedule parsing and custom agent experiments",
    ],
  },
  "notebooklm-watermark-remover": {
    displayName: "NotebookLM Watermark Remover",
    status: "Completed",
    description:
      "A lightweight Python command-line tool that detects and cleans NotebookLM watermarks from PDFs, slides, and images.",
    overview:
      "A pure CLI utility using image processing and inpainting techniques to remove NotebookLM labels from exported study decks and documents.",
    problem:
      "Exported slides and handouts often carry recurring corner watermarks that distract from clean study notes.",
    highlights: [
      "Supports PDF documents, PowerPoint files, and common image formats",
      "Uses targeted detection and inpainting instead of crude solid boxes",
      "Backed by an automated Python test suite",
    ],
  },
  "unified-api-server": {
    displayName: "Unified API Server",
    status: "Completed",
    description:
      "A modular FastAPI server that auto-loads folders as live endpoints for text-to-speech, media downloads, and QR codes.",
    overview:
      "A single Python backend designed to host small utility services with minimal boilerplate by discovering service modules automatically.",
    problem:
      "Running separate small backends for simple utilities adds setup overhead; grouping them under one auto-loading server keeps tools easy to maintain.",
    highlights: [
      "Zero-config folder discovery for adding new API services",
      "Built-in endpoints for Edge neural text-to-speech, yt-dlp, and QR codes",
      "Clean FastAPI structure ready for local or container runs",
    ],
  },
  "lumina-facebook-page-bot": {
    displayName: "Lumina Page Bot",
    status: "Active",
    description:
      "A Node.js and TypeScript service connecting Facebook Pages and Messenger APIs with automated chat replies and page tools.",
    overview:
      "A modular Express service built around Meta's Pages and Messenger APIs for publishing posts, handling comments, and running automated chat responses.",
    highlights: [
      "Duplicate-message protection and per-user reply locking",
      "Endpoints for page insights, posts, and comment moderation",
      "Integrates multi-turn conversational replies",
    ],
  },
  "linkedin-autopilot": {
    displayName: "LinkedIn Autopilot",
    status: "Experimental",
    description:
      "A Python and Playwright automation script that explores job search filtering, form filling, and session logging.",
    overview:
      "A browser automation experiment built to practice Playwright workflows, form state handling, and structured session reporting.",
    highlights: [
      "Playwright browser orchestration written in Python",
      "Config-driven profile answers and structured runtime logs",
      "Generates session summaries after each run",
    ],
  },
  "micro-downloader": {
    displayName: "Micro Downloader",
    status: "Completed",
    description:
      "A desktop video downloader built with Python and Tkinter for saving media and playlists through yt-dlp.",
    overview:
      "A straightforward graphical interface over yt-dlp so downloading videos or playlists does not require typing long terminal flags.",
    problem:
      "Command-line media downloaders are powerful, but a clean desktop window makes batch playlist downloads much simpler to follow.",
    highlights: [
      "Supports YouTube, Facebook, TikTok, and full playlists",
      "Progress tracking for individual playlist items",
      "Cross-platform Python Tkinter desktop interface",
    ],
  },
  "windows-user-profile-renamer": {
    displayName: "Windows Profile Renamer",
    status: "Completed",
    description:
      "A guided PowerShell utility that safely renames a Windows user profile folder, updates registry paths, and adds fallback links.",
    overview:
      "An interactive script toolkit that automates the tricky steps Windows leaves behind when renaming a local user account.",
    problem:
      "Changing a Windows account name leaves the underlying C:\\Users folder unchanged, and renaming it manually often breaks system settings.",
    highlights: [
      "Updates registry SID mappings alongside the profile folder",
      "Creates compatibility junctions so older paths keep working",
      "Step-by-step interactive control panel",
    ],
  },
  "xampp-repair-tool": {
    displayName: "XAMPP Repair Tool",
    status: "Completed",
    description:
      "A Windows command-line recovery utility that checks port conflicts and repairs common XAMPP MySQL and Apache crashes.",
    overview:
      "A PowerShell-backed utility built to recover broken local XAMPP setups without manually hunting down corrupted lock and log files.",
    problem:
      "Local PHP and MySQL environments in XAMPP frequently refuse to start after unexpected shutdowns or port collisions.",
    highlights: [
      "Quick repair mode for locked PID and corrupted Aria/InnoDB logs",
      "Port conflict detection for Apache and MySQL",
      "Step-by-step recovery documentation included",
    ],
  },
  exploitlabs: {
    displayName: "ExploitLabs",
    status: "Experimental",
    description:
      "A private sandbox of Python networking and security scripts built for hands-on cybersecurity study.",
    overview:
      "A personal collection of small proof-of-concept scripts and networking tools created strictly for learning defensive and offensive fundamentals.",
    highlights: [
      "Networking utilities and lab exercises in Python",
      "Built alongside formal cybersecurity coursework",
    ],
  },
  groundzero: {
    displayName: "GroundZero Website",
    status: "Active",
    description:
      "The website for GroundZero Community, a developer group for sharing projects and collaborating in the open.",
    overview:
      "Built with Next.js and TypeScript to give the GroundZero open-source group a simple home on the web.",
    highlights: [
      "Smooth scrolling interactions and responsive layout",
      "Shared space highlighting community projects and initiatives",
    ],
  },
  ccs: {
    displayName: "CCS Attendance Releases",
    status: "Completed",
    description:
      "Public release repository hosting Android scanner APK builds and guides for the college club attendance system.",
    overview:
      "Provides compiled Android releases for event officers and links directly to the web attendance dashboard.",
    highlights: [
      "Distributes official Android APK builds for barcode and QR scanning",
      "Connects directly to the live web administrative portal",
    ],
  },
  ccsas: {
    displayName: "CCSAS Core",
    status: "Active",
    description:
      "Core application code for the college attendance system covering student roles, QR generation, and event exports.",
    overview:
      "Handles the core logic behind student profiles, QR attendance scanning, event setup, and spreadsheet-friendly matrix exports.",
    highlights: [
      "Role-aware student and officer workflows",
      "QR code generation and attendance matrix export tools",
    ],
  },
  "lumora-frontend": {
    displayName: "Lumora Frontend",
    status: "Active",
    description:
      "The TypeScript web interface for Lumora, covering feed views, short share links, and video playback.",
    overview:
      "Frontend codebase powering the Lumora social web app.",
    highlights: [
      "Dynamic short URL routes and interactive action controls",
      "Global feed video playback synchronization",
    ],
  },
  "lumora-backend": {
    displayName: "Lumora Backend",
    status: "Active",
    description:
      "The TypeScript API service backing Lumora posts, media filtering, and user interactions.",
    overview:
      "Server-side repository supporting data endpoints and video media handling for Lumora.",
    highlights: [
      "Media filtering supporting standard video formats",
      "Structured API layer built in TypeScript",
    ],
  },
  "lumora-new": {
    displayName: "Lumora Rewrite",
    status: "Experimental",
    description:
      "An experimental TypeScript workspace testing a cleaner foundation for the Lumora web app.",
    overview:
      "Early exploration repo for rethinking Lumora's structure and codebase organization.",
  },
  "0xp47.github.io": {
    displayName: "jaypatrickcano.dev",
    status: "Active",
    description:
      "This personal website, built with Next.js and Tailwind CSS to organize projects, notes, and verified credentials.",
    overview:
      "Statically exported Next.js site combining automated GitHub repository data, writing, and light/dark theme support.",
    highlights: [
      "Static Next.js build with automated repository and credential scripts",
      "Includes personal writing, project explorer, and verified badges",
      "Keyboard-friendly navigation and reduced-motion support",
    ],
  },
  "0xp47": {
    displayName: "GitHub Profile Hub",
    status: "Active",
    description:
      "My GitHub profile README repository with automated workflows that refresh repository stats and recent activity.",
    overview:
      "Maintains the landing page of my GitHub account with scheduled stats updates.",
  },
  qr: {
    displayName: "Quick QR Page",
    status: "Completed",
    description:
      "A simple static web page hosted on a custom subpath for quick QR link sharing.",
    overview:
      "Minimal HTML page deployed through GitHub Pages for fast mobile access.",
  },
  test: {
    displayName: "Static Hosting Sandbox",
    status: "Experimental",
    description:
      "A small HTML repository used to test GitHub Pages deployments and custom domain routing.",
    overview:
      "Scratch space for verifying static hosting behavior before deploying changes.",
  },
};

export function getProjectDetail(repoName: string): ProjectDetailOverride | null {
  if (!repoName) return null;
  return PROJECT_DETAILS[repoName.toLowerCase()] ?? null;
}

export function formatProjectDisplayName(name: string): string {
  if (!name) return "";
  const detail = getProjectDetail(name);
  if (detail?.displayName) return detail.displayName;
  return name
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
