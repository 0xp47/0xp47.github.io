"use client";

import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { ArrowLeft, X, Search, RotateCcw, Folder, ChevronDown, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useMemo, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";

import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { projects, projectFilters, sectionMeta } from "@/lib/portfolio-data";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeader } from "@/components/shared/section-header";
import { ViewToggle } from "@/components/shared/view-toggle";
import { ScrollToTop } from "@/components/shared/scroll-to-top";
import { ProjectCard, type Project } from "@/components/shared/project-card";
import { ProjectDetailDrawer } from "@/components/shared/project-detail-drawer";
import { EASE_OUT_EXPO } from "@/lib/animation-variants";
import { cn } from "@/lib/utils";

const smoothScrollEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

const emptySubscribe = () => () => {};

export function ProjectsPageClient() {
  const lenis = useLenis();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const prefersReducedMotion = useSafeReducedMotion();
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  // Filters and search state
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"default" | "name-asc" | "name-desc" | "updated" | "created" | "stars">("default");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const PROJECTS_PER_PAGE = 6;

  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  // Active filters count for mobile display
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (activeFilter !== "All") count++;
    if (selectedTech) count++;
    if (sortBy !== "default") count++;
    return count;
  }, [activeFilter, selectedTech, sortBy]);

  const handleScrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, {
        offset: 0,
        duration: prefersReducedMotion ? 0 : 1.25,
        easing: smoothScrollEasing,
      });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  // Compile all unique technologies with counts
  const { techCounts, topTechs } = useMemo(() => {
    const counts: Record<string, number> = {};
    projects.forEach((p) => {
      p.stack.forEach((tech) => {
        counts[tech] = (counts[tech] || 0) + 1;
      });
    });
    const techs = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([tech]) => tech);
    return { techCounts: counts, topTechs: techs };
  }, []);

  // Filtering and sorting logic
  const filteredProjects = useMemo(() => {
    let result = projects;

    if (activeFilter !== "All") {
      result = result.filter((p) => p.category === activeFilter);
    }

    if (selectedTech) {
      result = result.filter((p) => p.stack.includes(selectedTech));
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.displayName.toLowerCase().includes(query) ||
          p.status.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.stack.some((tech) => tech.toLowerCase().includes(query))
      );
    }

    if (sortBy === "name-asc") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      result = [...result].sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "updated") {
      result = [...result].sort((a, b) => {
        const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return dateB - dateA;
      });
    } else if (sortBy === "created") {
      result = [...result].sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      });
    } else if (sortBy === "stars") {
      result = [...result].sort((a, b) => (b.stars || 0) - (a.stars || 0));
    }

    return result;
  }, [activeFilter, selectedTech, searchQuery, sortBy]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);
  }, [filteredProjects]);

  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
    return filteredProjects.slice(startIndex, startIndex + PROJECTS_PER_PAGE);
  }, [filteredProjects, currentPage]);

  // Reset page when filters change (during render)
  const [prevFilters, setPrevFilters] = useState({
    search: searchQuery,
    filter: activeFilter,
    tech: selectedTech,
    sort: sortBy,
  });

  if (
    prevFilters.search !== searchQuery ||
    prevFilters.filter !== activeFilter ||
    prevFilters.tech !== selectedTech ||
    prevFilters.sort !== sortBy
  ) {
    setPrevFilters({
      search: searchQuery,
      filter: activeFilter,
      tech: selectedTech,
      sort: sortBy,
    });
    setCurrentPage(1);
  }

  // Scroll to top when page changes (skip initial render)
  const isFirstMount = useRef(true);
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (lenis) {
      lenis.scrollTo(0, {
        offset: 0,
        duration: prefersReducedMotion ? 0 : 0.9,
        easing: smoothScrollEasing,
      });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  }, [currentPage, lenis, prefersReducedMotion]);

  // Disable scroll when drawer is open
  useEffect(() => {
    if (selectedProject || isMobileFilterOpen) {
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
  }, [selectedProject, isMobileFilterOpen, lenis]);

  // Mobile Filter Drawer accessibility & key bindings
  useEffect(() => {
    if (!isMobileFilterOpen) return;

    const timer = setTimeout(() => {
      if (mobileDrawerRef.current) {
        const focusable = mobileDrawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length > 0) {
          focusable[0].focus();
        }
      }
    }, 100);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileFilterOpen(false);
        return;
      }
      if (e.key === "Tab" && mobileDrawerRef.current) {
        const focusable = mobileDrawerRef.current.querySelectorAll<HTMLElement>(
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
        } else {
          if (document.activeElement === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileFilterOpen]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background">
      {/* Main Content Wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: EASE_OUT_EXPO }}
        className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14 md:px-8 md:py-20 lg:px-10"
      >
        {/* Navigation Header */}
        <PageHeader backHref="/" backLabel="Back to portfolio" rightLabel="Projects Explorer" />

        {/* Section Header */}
        <SectionHeader eyebrow={sectionMeta.projects.eyebrow} title={sectionMeta.projects.title} />

        {/* 2-Column Dashboard Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">
          {/* LEFT SIDEBAR: Controls Center */}
          <aside className="hidden lg:block lg:sticky lg:top-24 h-fit space-y-8 lg:border-r lg:border-border/10 lg:pr-8">

            {/* Search Input */}
            <div className="space-y-2">
              <label className="font-mono text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest block">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground/75 z-10" />
                <input
                  type="text"
                  placeholder="Filter by keyword…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-neutral-300 bg-white py-2.5 pl-10 pr-8 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-500 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-neutral-700 focus:outline-none transition-colors duration-200 font-mono"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground/50 hover:text-foreground transition-colors cursor-pointer z-10"
                  >
                    <X className="size-2.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Sort Order */}
            <div className="space-y-2">
              <label className="font-mono text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest block">
                Sort By
              </label>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "default" | "name-asc" | "name-desc" | "updated" | "created" | "stars")}
                  className="w-full rounded-full border border-neutral-300 bg-white pl-4 pr-10 py-2 text-[10px] font-mono font-bold tracking-wide text-neutral-700 hover:text-black dark:text-neutral-300 dark:hover:text-white focus:border-neutral-500 dark:focus:border-neutral-700 focus:outline-none cursor-pointer transition-colors duration-200 appearance-none uppercase dark:border-neutral-800 dark:bg-[#0a0a0a]"
                >
                  <option value="default" className="bg-card text-card-foreground">DEFAULT ORDER</option>
                  <option value="name-asc" className="bg-card text-card-foreground">NAME (A-Z)</option>
                  <option value="name-desc" className="bg-card text-card-foreground">NAME (Z-A)</option>
                  <option value="updated" className="bg-card text-card-foreground">LAST UPDATED</option>
                  <option value="created" className="bg-card text-card-foreground">DATE CREATED</option>
                  <option value="stars" className="bg-card text-card-foreground">STARS & POPULARITY</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground/60 z-10" />
              </div>
            </div>

            {/* Directory Categories list */}
            <div className="space-y-2">
              <label className="font-mono text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest block">
                Categories
              </label>
              <nav className="flex flex-col gap-1 font-mono text-[11px]" aria-label="Category filters">
                {projectFilters.map((filter) => {
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={cn(
                        "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all duration-200 cursor-pointer hover:bg-foreground/[0.04]",
                        isActive
                          ? "bg-foreground text-background font-bold"
                          : "text-muted-foreground hover:text-foreground hover:translate-x-0.5"
                      )}
                    >
                      <Folder className={cn("size-3.5", isActive ? "fill-current" : "")} />
                      {filter}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Technology tags stack selection */}
            <div className="space-y-2.5">
              <label className="font-mono text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest block">
                Technologies
              </label>
              <div 
                data-lenis-prevent
                className="flex flex-wrap gap-1.5 max-h-[280px] overflow-y-auto pr-2 py-1 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent"
              >
                {topTechs.map((tech) => {
                  const isSelected = selectedTech === tech;
                  return (
                    <button
                      key={tech}
                      onClick={() => setSelectedTech(isSelected ? null : tech)}
                      aria-pressed={isSelected}
                      className={cn(
                        "font-mono text-[10px] tracking-wide transition-colors duration-300 cursor-pointer shrink-0 decoration-border underline-offset-2",
                        isSelected
                          ? "text-foreground underline"
                          : "text-muted-foreground/55 hover:text-foreground",
                      )}
                    >
                      {tech} <span className="opacity-40 text-[8px] tabular-nums">({techCounts[tech]})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reset Filters button */}
            {(searchQuery || activeFilter !== "All" || selectedTech) && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("All");
                  setSelectedTech(null);
                }}
                className="inline-flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground/55 hover:text-foreground transition-colors duration-300 cursor-pointer"
              >
                <RotateCcw className="size-3" />
                Reset Filters
              </button>
            )}
          </aside>

          {/* RIGHT COLUMN: Projects Explorer List */}
          <div className="min-w-0 space-y-6">
            {/* Mobile Controls Row */}
            <div className="flex lg:hidden items-stretch gap-2.5 mb-2">
              <div className="relative min-w-0 flex-1">
                <Search className="absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground/75 z-10" />
                <input
                  type="text"
                  placeholder="Search projects…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-neutral-300 bg-white py-2.5 pl-10 pr-8 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-500 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-neutral-700 focus:outline-none transition-colors duration-200 font-mono"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground/50 hover:text-foreground transition-colors cursor-pointer z-10"
                  >
                    <X className="size-2.5" />
                  </button>
                )}
              </div>
              
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(true)}
                className="inline-flex shrink-0 items-center justify-center gap-2 chamfer-btn border border-border/45 bg-muted px-3.5 sm:px-5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:text-foreground transition duration-300 cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="size-3.5" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex size-4 items-center justify-center rounded-full bg-foreground text-background text-[8px] font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Stats and Layout switcher row */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/10 pb-3">
              <span className="font-mono text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest">
                Showing {filteredProjects.length} of {projects.length} projects
              </span>

              {/* Grid/List Toggle Switcher */}
              <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />
            </div>

            {/* Dynamic View rendering: Toggles columns rather than hiding descriptions */}
            <LayoutGroup>
              <motion.div
                key={`${viewMode}-${currentPage}-${activeFilter}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className={cn(
                  "grid grid-cols-1 gap-6 mt-8 items-stretch",
                  viewMode === "grid" ? "sm:grid-cols-2 max-w-[780px]" : "max-w-[780px]"
                )}
              >
                {paginatedProjects.map((project, i) => (
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, y: 16, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.65,
                      delay: prefersReducedMotion ? 0 : i * 0.05,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="h-full min-w-0"
                  >
                    <ProjectCard project={project} onViewDetails={setSelectedProject} />
                  </motion.div>
                ))}
              </motion.div>
            </LayoutGroup>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-2 mt-12 pt-6 border-t border-neutral-800/80 font-mono">
                {/* Previous Button */}
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  className="flex size-9 sm:size-8 items-center justify-center chamfer-btn border border-neutral-300 bg-white text-neutral-600 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="size-4" />
                </button>

                {/* Compact page indicator on phones, numbered pagination on larger screens */}
                <span className="sm:hidden min-w-[92px] text-center font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground tabular-nums">
                  Page {currentPage} / {totalPages}
                </span>

                {/* Page Numbers */}
                <div className="hidden sm:flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                    const isActive = currentPage === page;
                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={cn(
                          "flex size-8 items-center justify-center chamfer-btn border text-[10px] font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer",
                          isActive
                            ? "border-neutral-900 bg-neutral-900 text-white font-semibold dark:border-white dark:bg-white dark:text-black"
                            : "border-neutral-300 bg-white text-neutral-600 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
                        )}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                {/* Next Button */}
                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  className="flex size-9 sm:size-8 items-center justify-center chamfer-btn border border-neutral-300 bg-white text-neutral-600 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            )}

            {/* Empty state */}
            {filteredProjects.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-border/10 rounded-xl"
              >
                <div className="rounded-full bg-neutral-900 border border-border/10 p-4 mb-4">
                  <Search className="size-6 text-muted-foreground/50" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">No projects found</h3>
                <p className="text-xs text-muted-foreground/80 mt-1 max-w-xs leading-relaxed">
                  No projects matched your active filters or search.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setActiveFilter("All");
                    setSelectedTech(null);
                  }}
                  className="mt-4 chamfer-btn border border-border/30 bg-foreground/5 px-5 py-1.5 text-[10px] font-mono font-bold tracking-widest uppercase text-foreground hover:bg-foreground hover:text-background transition duration-300 cursor-pointer"
                >
                  Clear filters
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 sm:mt-24 pt-8 border-t border-border/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between w-full">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="size-3.5 group-hover:-translate-x-1 transition-transform duration-300" />
            Back to portfolio
          </Link>
          <span className="text-[10px] font-mono text-muted-foreground/30">
            © {new Date().getFullYear()} Jay Patrick Cano
          </span>
        </footer>
      </motion.div>

      <ProjectDetailDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Mobile Filters Drawer */}
      {isMounted ? createPortal(
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-[2147483648] bg-black/60 backdrop-blur-sm cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
            />

            {/* Slide-over Drawer */}
            <motion.div
              ref={mobileDrawerRef}
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              aria-label="Filter options"
              className="fixed inset-y-0 right-0 z-[2147483648] flex h-full w-full max-w-xs flex-col border-l border-border/10 bg-background/95 px-5 py-4 shadow-2xl backdrop-blur-xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-border/10 pb-3 mb-4">
                <div className="min-w-0">
                  <span className="font-mono text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest block mb-0.5">
                    Filters & Sort
                  </span>
                  <h2 className="text-sm font-bold tracking-tight text-foreground uppercase font-mono">
                    Controls Center
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border/30 hover:border-foreground/30 hover:bg-foreground hover:text-background transition duration-300 text-muted-foreground cursor-pointer"
                  aria-label="Close filters"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              {/* Drawer Body Content */}
              <div 
                data-lenis-prevent
                className="flex-1 overflow-y-auto space-y-6 pr-1 scrollbar-none font-mono"
              >
                {/* Sort Order */}
                <div className="space-y-2">
                  <label className="font-mono text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest block">
                    Sort By
                  </label>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as "default" | "name-asc" | "name-desc" | "updated" | "created" | "stars")}
                      className="w-full rounded-lg border border-border/40 bg-muted pl-3 pr-8 py-2 text-[10px] font-mono font-bold tracking-wide text-muted-foreground focus:border-foreground/30 focus:outline-none focus:ring-2 focus:ring-foreground/15 backdrop-blur-sm cursor-pointer transition duration-300 appearance-none uppercase"
                    >
                      <option value="default" className="bg-card text-card-foreground">DEFAULT ORDER</option>
                      <option value="name-asc" className="bg-card text-card-foreground">NAME (A-Z)</option>
                      <option value="name-desc" className="bg-card text-card-foreground">NAME (Z-A)</option>
                      <option value="updated" className="bg-card text-card-foreground">LAST UPDATED</option>
                      <option value="created" className="bg-card text-card-foreground">DATE CREATED</option>
                      <option value="stars" className="bg-card text-card-foreground">STARS & POPULARITY</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground/60 z-10" />
                  </div>
                </div>

                {/* Directory Categories list */}
                <div className="space-y-2">
                  <label className="font-mono text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest block">
                    Categories
                  </label>
                  <nav className="flex flex-col gap-1 text-[10px]" aria-label="Category filters">
                    {projectFilters.map((filter) => {
                      const isActive = activeFilter === filter;
                      return (
                        <button
                          key={filter}
                          type="button"
                          onClick={() => setActiveFilter(filter)}
                          className={cn(
                            "w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-left transition duration-300 cursor-pointer hover:bg-foreground/[0.04]",
                            isActive
                              ? "bg-foreground text-background font-bold"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          <Folder className={cn("size-3.5", isActive ? "fill-current" : "")} />
                          {filter}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Technology tags stack selection */}
                <div className="space-y-2.5">
                  <label className="font-mono text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest block">
                    Technologies
                  </label>
                  <div 
                    data-lenis-prevent
                    className="flex flex-wrap gap-1 max-h-[200px] overflow-y-auto pr-1 py-1 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent"
                  >
                    {topTechs.map((tech) => {
                      const isSelected = selectedTech === tech;
                      return (
                        <button
                          key={tech}
                          onClick={() => setSelectedTech(isSelected ? null : tech)}
                          aria-pressed={isSelected}
                          className={cn(
                            "font-mono text-[10px] tracking-wide transition-colors duration-300 cursor-pointer shrink-0 decoration-border underline-offset-2",
                            isSelected
                              ? "text-foreground underline"
                              : "text-muted-foreground/55 hover:text-foreground",
                          )}
                        >
                          {tech} <span className="opacity-40 text-[8px] tabular-nums">({techCounts[tech]})</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className="border-t border-border/10 pt-4 space-y-2 pb-2">
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full rounded-lg bg-foreground hover:bg-foreground/90 py-2.5 text-center font-mono text-[10px] font-bold uppercase tracking-widest text-background transition duration-300 cursor-pointer"
                >
                  View {filteredProjects.length} Projects
                </button>
                {(searchQuery || activeFilter !== "All" || selectedTech || sortBy !== "default") && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveFilter("All");
                      setSelectedTech(null);
                      setSortBy("default");
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-border/30 hover:border-foreground/30 py-2 font-mono text-[9px] font-bold text-muted-foreground hover:text-foreground transition duration-300 cursor-pointer uppercase tracking-wider"
                  >
                    <RotateCcw className="size-3" />
                    Reset All
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
      document.body
      ) : null}

      {/* Back to Top */}
      <ScrollToTop show={showBackToTop} onClick={handleScrollToTop} />
    </main>
  );
}
