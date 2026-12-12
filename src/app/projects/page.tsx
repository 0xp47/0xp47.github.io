import type { Metadata } from "next";
import { ProjectsPageClient } from "./projects-page-client";

export const metadata: Metadata = {
  title: "Software Projects",
  description:
    "Software applications, tools, and technical experiments built by Jay Patrick Cano (0xp47), including web apps, mobile apps, and AI projects.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Software Projects | Jay Patrick Cano",
    description:
      "Software applications, tools, and technical experiments built by Jay Patrick Cano (0xp47), including web apps, mobile apps, and AI projects.",
    url: "/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Projects | Jay Patrick Cano",
    description:
      "Software applications, tools, and technical experiments built by Jay Patrick Cano (0xp47), including web apps, mobile apps, and AI projects.",
  },
};

export default function Page() {
  return <ProjectsPageClient />;
}
