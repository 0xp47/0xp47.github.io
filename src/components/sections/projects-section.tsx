"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { projects, projectFilters, sectionMeta } from "@/lib/portfolio-data";
import { Section } from "@/components/shared/section";
import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO, fadeUpVariants } from "@/lib/animation-variants";
import { ProjectCard, type Project } from "@/components/shared/project-card";
import { ProjectDetailDrawer } from "@/components/shared/project-detail-drawer";

const FEATURED_PROJECT_ORDER = [
  "tdrive",
  "axiom-lms",
  "pos-and-inventory-system",
  "lumora",
  "ccs-assistant",
  "room-209",
  "philnits-ip-exam",
  "ccsas-dashboard",
];

export function ProjectsSection() {
  const lenis = useLenis();
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [selectedProject, lenis]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return [...projects].sort((a, b) => {
        const aSlug = a.name.toLowerCase();
        const bSlug = b.name.toLowerCase();
        const aIndex = FEATURED_PROJECT_ORDER.indexOf(aSlug);
        const bIndex = FEATURED_PROJECT_ORDER.indexOf(bSlug);
        if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
        if (aIndex !== -1) return -1;
        if (bIndex !== -1) return 1;
        return 0;
      });
    }
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const displayedProjects = useMemo(() => {
    return filteredProjects.slice(0, 8);
  }, [filteredProjects]);

  return (
    <Section id="projects" eyebrow={sectionMeta.projects.eyebrow} title={sectionMeta.projects.title}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3, margin: "0px 0px -10% 0px" }}
        variants={fadeUpVariants}
        className="mb-4 sm:mb-5 w-fit max-w-full overflow-x-auto scrollbar-none will-change-transform"
      >
        <nav className="flex items-center gap-2 py-0.5" aria-label="Project filters">
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter;
            const count = filter === "All" ? projects.length : projects.filter((p) => p.category === filter).length;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "inline-flex items-center gap-2 chamfer-btn py-1.5 px-3.5 font-mono text-[11px] uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer select-none focus-visible:ring-1 focus-visible:ring-foreground focus-visible:outline-hidden",
                  isActive
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-black font-semibold shadow-xs"
                    : "border border-neutral-300 bg-white text-neutral-600 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
                )}
              >
                <span>{filter}</span>
                <span className="text-[10px] tabular-nums opacity-60">({count})</span>
              </button>
            );
          })}
        </nav>
      </motion.div>

      <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 max-w-[780px] items-stretch">
        {displayedProjects.map((project, index) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 36, scale: 0.975 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.18, margin: "0px 0px -8% 0px" }}
            transition={{
              duration: 1.15,
              delay: (index % 2) * 0.14,
              ease: EASE_OUT_EXPO,
            }}
            className="h-full will-change-transform"
          >
            <ProjectCard project={project} onViewDetails={setSelectedProject} />
          </motion.div>
        ))}
      </div>

      {filteredProjects.length > 8 && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3, margin: "0px 0px -8% 0px" }}
          variants={fadeUpVariants}
          className="mt-8 sm:mt-10 flex justify-center will-change-transform"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 chamfer-btn-lg border border-neutral-300 bg-white px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_10px_24px_rgba(0,0,0,0.45)] cursor-pointer focus-visible:ring-1 focus-visible:ring-foreground focus-visible:outline-hidden"
          >
            <span>See All Projects</span>
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      )}

      <ProjectDetailDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}
