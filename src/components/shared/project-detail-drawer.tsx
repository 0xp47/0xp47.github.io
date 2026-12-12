"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, X, GitBranch, ExternalLink } from "lucide-react";
import { marked } from "marked";
import { VERCEL_METADATA_MAP, formatCommitDate, type Project } from "@/components/shared/project-card";
import { formatProjectDisplayName } from "@/lib/project-details";

const emptySubscribe = () => () => {};

const customRenderer = {
  code({ text, lang }: { text: string; lang?: string; escaped: boolean }) {
    const language = lang || "code";
    const escapedCode = String(text).replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return `<div class="relative group/code my-4">
      <pre data-lang="${language}" class="font-mono rounded-lg p-4 text-[10.5px] leading-relaxed overflow-x-auto max-h-[350px]"><code>${escapedCode}</code></pre>
      <button 
        type="button" 
        class="absolute top-2.5 right-3 opacity-0 group-hover/code:opacity-100 transition-opacity bg-foreground/[0.04] hover:bg-foreground/[0.08] border border-border/15 rounded px-2.5 py-1 text-[8.5px] font-mono text-muted-foreground hover:text-foreground cursor-pointer copy-code-btn"
      >
        Copy
      </button>
    </div>`;
  },
};

marked.use({ renderer: customRenderer as Partial<import("marked").Renderer> });

function sanitizeHtml(html: string): string {
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/\son\w+\s*=\s*(["']).*?\1/gi, "")
    .replace(/\son\w+\s*=\s*[^\s>]+/gi, "")
    .replace(/javascript\s*:/gi, "void:");
}

function parseMarkdownToHtml(markdown: string): string {
  if (!markdown) return "";
  try {
    const raw = marked.parse(markdown, { async: false }) as string;
    return sanitizeHtml(raw);
  } catch (e) {
    console.error("Failed to parse markdown with marked:", e);
    return markdown;
  }
}

interface ProjectDetailDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailDrawer({ project, onClose }: ProjectDetailDrawerProps) {
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    const timer = setTimeout(() => {
      if (drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length > 0) {
          focusable[0].focus();
        }
      }
    }, 100);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            last.focus();
            e.preventDefault();
          }
        } else if (document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    if (!project) return;

    const handleCopyClick = async (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target && target.classList.contains("copy-code-btn")) {
        const pre = target.previousElementSibling as HTMLElement;
        const codeElement = pre?.querySelector("code");
        if (codeElement) {
          try {
            await navigator.clipboard.writeText(codeElement.innerText);
            target.textContent = "Copied!";
            target.classList.add("text-foreground", "font-bold");
            setTimeout(() => {
              target.textContent = "Copy";
              target.classList.remove("text-foreground", "font-bold");
            }, 2000);
          } catch (err) {
            console.error("Failed to copy code: ", err);
          }
        }
      }
    };

    document.addEventListener("click", handleCopyClick);
    return () => document.removeEventListener("click", handleCopyClick);
  }, [project]);

  if (!isMounted || typeof document === "undefined") return null;

  const projectMeta = project ? VERCEL_METADATA_MAP[project.name.toLowerCase()] : null;
  const effectiveLive =
    projectMeta?.liveUrl ||
    (project?.live && !project.live.includes("github.com") ? project.live : null);
  const displayName = project ? formatProjectDisplayName(project.name) : "";

  return createPortal(
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            className="fixed inset-0 z-[2147483648] bg-black/60 backdrop-blur-sm cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            ref={drawerRef}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${displayName} details`}
            className="fixed inset-y-0 right-0 z-[2147483648] flex h-full w-full max-w-lg flex-col border-l border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#0a0a0a] px-4 py-3 shadow-2xl backdrop-blur-xl sm:px-8 sm:py-4"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 pb-2.5 mb-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-[9px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">
                    {project.category}
                  </span>
                  <span className="text-neutral-400 dark:text-neutral-600 text-[9px]">·</span>
                  <span className="font-mono text-[9px] font-semibold text-neutral-700 dark:text-neutral-300 uppercase tracking-wider">
                    {project.status}
                  </span>
                </div>
                <h2 className="text-lg font-bold tracking-tight text-neutral-900 dark:text-white break-words">
                  {displayName}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex size-8 shrink-0 items-center justify-center chamfer-btn border border-neutral-300 bg-neutral-100 hover:border-neutral-400 hover:text-black hover:bg-neutral-200 dark:border-neutral-800 dark:bg-[#121212] dark:hover:border-neutral-700 dark:hover:text-white transition-all duration-200 active:scale-95 text-neutral-600 dark:text-neutral-400 cursor-pointer"
                aria-label="Close details"
              >
                <X className="size-3.5" />
              </button>
            </div>

            {/* Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar font-sans text-xs leading-relaxed text-muted-foreground/90"
            >
              {/* Summary */}
              <div className="space-y-1.5">
                <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-foreground">
                  Overview
                </h4>
                <p className="text-neutral-700 dark:text-neutral-300">
                  {project.overview || project.description}
                </p>
              </div>

              {project.problem && (
                <div className="space-y-1.5 pt-3 border-t border-border/10">
                  <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-foreground">
                    Why I Built It
                  </h4>
                  <p>{project.problem}</p>
                </div>
              )}

              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-1.5 pt-3 border-t border-border/10">
                  <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-foreground">
                    Key Parts
                  </h4>
                  <ul className="list-disc pl-4 space-y-1">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack */}
              <div className="space-y-1.5 pt-3 border-t border-border/10">
                <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-foreground">
                  Technologies
                </h4>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] leading-relaxed text-muted-foreground/75 break-words">
                  {project.stack.join("  ·  ")}
                </p>
              </div>

              {/* Latest Update */}
              {project.latestCommit?.message && (
                <div className="space-y-1 pt-3 border-t border-border/10">
                  <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-foreground">
                    Latest Update
                  </h4>
                  <p className="font-mono text-[10.5px] text-muted-foreground/80">
                    {project.latestCommit.message}
                    {project.latestCommit.date && (
                      <span className="opacity-60"> · {formatCommitDate(project.latestCommit.date)}</span>
                    )}
                  </p>
                </div>
              )}

              {/* Repository README */}
              {project.readme && (
                <div className="space-y-3 pt-3 border-t border-border/10 text-xs leading-relaxed text-muted-foreground/80">
                  <h4 className="font-mono text-[10px] font-bold uppercase tracking-wider text-foreground mb-1.5">
                    Repository Notes
                  </h4>
                  <div
                    className="markdown-body pr-1"
                    dangerouslySetInnerHTML={{ __html: parseMarkdownToHtml(project.readme) }}
                  />
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-start flex-wrap gap-3 pt-2.5 border-t border-border/10 mt-3 font-mono text-[9px]">
              {effectiveLive && (
                <a
                  href={effectiveLive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 chamfer-btn border border-neutral-900 bg-neutral-900 text-white dark:border-neutral-700 dark:bg-white dark:text-black px-4 py-1.5 font-bold uppercase tracking-wider hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  <ExternalLink className="size-3" />
                  Visit Live App
                </a>
              )}
              {project.isPrivate ? (
                <span className="inline-flex items-center gap-1.5 border border-border/30 chamfer-btn px-4 py-1.5 text-muted-foreground/70">
                  <Lock className="size-3" />
                  Private Repository
                </span>
              ) : (
                project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-border/30 dark:bg-transparent dark:text-muted-foreground dark:hover:border-foreground/30 dark:hover:bg-foreground dark:hover:text-background chamfer-btn px-4 py-1.5 font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
                  >
                    <GitBranch className="size-3" />
                    View Source
                  </a>
                )
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
