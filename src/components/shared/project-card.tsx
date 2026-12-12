"use client";

import { useMemo } from "react";
import { ChevronsUpDown, GitBranch } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { cn } from "@/lib/utils";
import type { EnrichedProject } from "@/lib/portfolio-data";

export type Project = EnrichedProject;

export interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
  className?: string;
}

interface VercelProjectMeta {
  displayName?: string;
  domain?: string;
  liveUrl?: string;
  repo?: string;
}

export const VERCEL_METADATA_MAP: Record<string, VercelProjectMeta> = {
  tdrive: {
    displayName: "Tdrive",
    domain: "tdrv.vercel.app",
    liveUrl: "http://tdrv.vercel.app/",
    repo: "0xp47/Tdrive",
  },
  "axiom-lms": {
    displayName: "Axiom LMS",
    domain: "axiom-lms.vercel.app",
    liveUrl: "https://axiom-lms.vercel.app",
    repo: "0xp47/Axiom-LMS",
  },
  "pos-and-inventory-system": {
    displayName: "POS & Inventory System",
    domain: "pos-and-inventory-system-navy.ver...",
    liveUrl: "https://pos-and-inventory-system-navy.vercel.app",
    repo: "0xp47/POS-and-Inventory-System",
  },
  lumora: {
    displayName: "Lumora",
    domain: "lumora-social.vercel.app",
    liveUrl: "https://lumora-social.vercel.app",
    repo: "0xp47/Lumora-Frontend",
  },
  "lumora-frontend": {
    displayName: "Lumora Frontend",
    domain: "lumora-social.vercel.app",
    liveUrl: "https://lumora-social.vercel.app",
    repo: "0xp47/Lumora-Frontend",
  },
  "ccs-assistant": {
    displayName: "CCS Assistant",
    domain: "ccs-assistant.vercel.app",
    liveUrl: "https://ccs-assistant.vercel.app",
    repo: "0xp47/ccs-assistant",
  },
  "room-209": {
    displayName: "Room 209",
    domain: "room-209.vercel.app",
    liveUrl: "https://room-209.vercel.app",
    repo: "0xp47/room-209",
  },
  "philnits-ip-exam": {
    displayName: "PhilNITS Reviewer",
    domain: "philnits-prep.vercel.app",
    liveUrl: "https://philnits-prep.vercel.app",
    repo: "0xp47/PhilNITS-IP-Exam",
  },
  "philnits-reviewer": {
    displayName: "PhilNITS Reviewer",
    domain: "philnits-prep.vercel.app",
    liveUrl: "https://philnits-prep.vercel.app",
    repo: "0xp47/PhilNITS-IP-Exam",
  },
  "ccsas-dashboard": {
    displayName: "CCSAS Dashboard",
    domain: "ccsas-dashboard.vercel.app",
    liveUrl: "https://ccsas-dashboard.vercel.app",
    repo: "0xp47/CCSAS-Dashboard",
  },
};

export function formatCommitDate(dateStr?: string): string {
  if (!dateStr) return "Recent";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "Recent";

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHours = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "1d ago";
  if (diffDays <= 7) return `${diffDays}d ago`;

  const isCurrentYear = date.getFullYear() === now.getFullYear();
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: isCurrentYear ? undefined : "numeric",
  });
}

export function ProjectCard({ project, onViewDetails, className }: ProjectCardProps) {
  const meta = useMemo(() => {
    const slug = project.name.toLowerCase();
    return VERCEL_METADATA_MAP[slug] || null;
  }, [project.name]);

  const isDeployed = Boolean(
    (project.live && !project.live.includes("github.com")) || meta?.liveUrl
  );

  const effectiveLive = isDeployed
    ? (project.live && !project.live.includes("github.com") ? project.live : meta?.liveUrl)
    : undefined;

  const repoSlug = useMemo(() => {
    if (meta?.repo) return meta.repo;
    if (project.github) {
      return project.github.replace(/^https?:\/\/github\.com\//, "");
    }
    return `0xp47/${project.name}`;
  }, [project, meta]);

  const displayName = project.displayName || meta?.displayName || project.name;

  const subtitle = useMemo(() => {
    if (isDeployed) {
      if (meta?.domain) return meta.domain;
      if (effectiveLive) {
        return effectiveLive.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
      }
    }
    return repoSlug;
  }, [isDeployed, meta, effectiveLive, repoSlug]);

  const externalTarget = isDeployed
    ? effectiveLive
    : (project.github || `https://github.com/0xp47/${project.name}`);

  const commitDate = project.latestCommit?.date || project.updatedAt;
  const relativeDate = formatCommitDate(commitDate);

  return (
    <article
      onClick={() => onViewDetails(project)}
      className={cn(
        "group relative flex flex-col justify-between cursor-pointer select-none p-[1px] transition-all duration-300 ease-out bg-neutral-200/80 hover:bg-neutral-400/90 dark:bg-neutral-800/60 dark:hover:bg-neutral-600/80 hover:-translate-y-1 active:scale-[0.99] hover:shadow-[0_14px_34px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_16px_38px_rgba(0,0,0,0.55)] h-full",
        className
      )}
      style={{
        clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
      }}
    >
      <div
        className="relative flex flex-col justify-between h-full bg-white p-3.5 sm:p-4 transition-colors duration-300 group-hover:bg-neutral-50/95 dark:bg-[#040404] dark:group-hover:bg-[#080808] overflow-hidden"
        style={{
          clipPath: "polygon(0 0, calc(100% - 13.5px) 0, 100% 13.5px, 100% 100%, 13.5px 100%, 0 calc(100% - 13.5px))",
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Top Header Row */}
        <div className="flex items-start justify-between gap-3 w-full pr-1">
          <div className="min-w-0 flex flex-col justify-center">
            <div className="flex items-center gap-2 min-w-0">
              {externalTarget ? (
                <a
                  href={externalTarget}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="text-[14px] sm:text-[14.5px] font-semibold text-neutral-900 dark:text-white tracking-tight truncate leading-tight transition-colors duration-200 group-hover:text-black dark:group-hover:text-white hover:underline"
                >
                  {displayName}
                </a>
              ) : (
                <h4 className="text-[14px] sm:text-[14.5px] font-semibold text-neutral-900 dark:text-white tracking-tight truncate leading-tight">
                  {displayName}
                </h4>
              )}
              <span className="shrink-0 font-mono text-[8.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 border border-neutral-200 bg-neutral-100 text-neutral-600 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:text-neutral-400">
                {project.status}
              </span>
            </div>
            {externalTarget ? (
              <a
                href={externalTarget}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate hover:text-neutral-900 dark:hover:text-white hover:underline transition-colors duration-200 leading-tight mt-1 font-mono"
              >
                {subtitle}
              </a>
            ) : (
              <span className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate leading-tight mt-1 font-mono">
                {subtitle}
              </span>
            )}
          </div>

          {/* Right Status Ring + Details Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {isDeployed ? (
              <div
                className="relative flex size-7 items-center justify-center rounded-full bg-neutral-100 border border-neutral-200 dark:bg-[#0a0a0a] dark:border-neutral-800 transition-transform duration-300 group-hover:scale-105 shrink-0"
                title="Live web deployment"
                aria-label="Live web deployment"
              >
                <svg className="size-7" viewBox="0 0 28 28">
                  <circle
                    cx="14"
                    cy="14"
                    r="12"
                    className="fill-neutral-100 stroke-neutral-200 dark:fill-[#0a0a0a] dark:stroke-[#1f1f1f]"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M 23 14 A 9 9 0 0 0 14 5"
                    fill="none"
                    stroke="currentColor"
                    className="text-foreground"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8.5 14.5 L11.5 17.5 L17.5 11"
                    fill="none"
                    className="stroke-neutral-800 dark:stroke-white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 14.5 L14.5 17 L20 11.5"
                    fill="none"
                    className="stroke-neutral-800 dark:stroke-white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            ) : (
              <div
                className="relative flex size-7 items-center justify-center rounded-full bg-neutral-100 border border-neutral-200 dark:bg-[#0a0a0a] dark:border-neutral-800 transition-transform duration-300 group-hover:scale-105 shrink-0"
                title="Source repository"
                aria-label="Source repository"
              >
                <GitBranch className="size-3.5 text-neutral-500 group-hover:text-neutral-800 dark:text-neutral-400 dark:group-hover:text-neutral-200 transition-colors duration-200" strokeWidth={1.8} />
              </div>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(project);
              }}
              aria-label={`View details for ${displayName}`}
              className="flex size-6 items-center justify-center text-neutral-400 group-hover:text-neutral-700 dark:text-neutral-500 dark:group-hover:text-neutral-200 transition-all duration-300 group-hover:scale-110 cursor-pointer"
            >
              <ChevronsUpDown className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Plain-English Project Summary */}
        <p className="mt-2.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-2 text-pretty">
          {project.description}
        </p>

        {/* Bottom Repository & Update Time */}
        <div className="mt-3 pt-2.5 border-t border-neutral-200 dark:border-neutral-800/60 flex items-center justify-between gap-2 text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-2 min-w-0">
            <SiGithub className="size-3.5 shrink-0 text-neutral-500 dark:text-neutral-400 transition-colors duration-200 group-hover:text-foreground/80" />
            <span
              className="truncate font-mono text-[10.5px] text-neutral-500 dark:text-neutral-400 leading-none"
              suppressHydrationWarning
            >
              {repoSlug} &middot; {relativeDate}
            </span>
          </div>
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-neutral-400 group-hover:text-neutral-700 dark:text-neutral-500 dark:group-hover:text-neutral-300 transition-colors">
            Details
          </span>
        </div>
      </div>
    </article>
  );
}
