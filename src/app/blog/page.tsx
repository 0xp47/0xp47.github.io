import type { Metadata } from "next";
import { BlogPageClient } from "./blog-page-client";

export const metadata: Metadata = {
  title: "Blog & Notes",
  description:
    "Articles and notes by Jay Patrick Cano (0xp47) on software development, open-source projects, technical tools, and lessons learned while building.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Notes | Jay Patrick Cano",
    description:
      "Articles and notes by Jay Patrick Cano (0xp47) on software development, open-source projects, technical tools, and lessons learned while building.",
    url: "/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Notes | Jay Patrick Cano",
    description:
      "Articles and notes by Jay Patrick Cano (0xp47) on software development, open-source projects, technical tools, and lessons learned while building.",
  },
};

export default function Page() {
  return <BlogPageClient />;
}
