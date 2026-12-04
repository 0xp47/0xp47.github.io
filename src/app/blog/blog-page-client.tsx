"use client";

import { motion, LayoutGroup } from "framer-motion";
import { ArrowLeft, ArrowRight, Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useMemo, useRef } from "react";
import { useLenis } from "lenis/react";

import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { blogPosts, sectionMeta } from "@/lib/portfolio-data";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeader } from "@/components/shared/section-header";
import { ViewToggle } from "@/components/shared/view-toggle";
import { ScrollToTop } from "@/components/shared/scroll-to-top";
import { BlogCard } from "@/components/shared/blog-card";
import { EASE_OUT_EXPO } from "@/lib/animation-variants";
import { cn } from "@/lib/utils";

const smoothScrollEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export function BlogPageClient() {
  const lenis = useLenis();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const prefersReducedMotion = useSafeReducedMotion();

  // Search and view states
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const POSTS_PER_PAGE = 8;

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

  // Filter logic
  const filteredPosts = useMemo(() => {
    let result = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.description.toLowerCase().includes(query) ||
          post.content.toLowerCase().includes(query) ||
          post.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return result;
  }, [searchQuery]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  }, [filteredPosts]);

  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  // Reset page when search changes (during render)
  const [prevSearch, setPrevSearch] = useState(searchQuery);

  if (prevSearch !== searchQuery) {
    setPrevSearch(searchQuery);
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
        <PageHeader backHref="/" backLabel="Back to portfolio" rightLabel="Blog Hub" />

        {/* Section Header */}
        <SectionHeader eyebrow={sectionMeta.blog.eyebrow} title={sectionMeta.blog.title} />

        {/* Controls Row (Search and Grid/List Switcher) */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-8">
          {/* Search bar */}
          <div className="relative w-full min-w-0 sm:max-w-sm">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-500 z-10" />
            <input
              type="text"
              placeholder="Search articles…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full chamfer-btn border border-neutral-300 bg-white text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-500 dark:border-neutral-800 dark:bg-[#040404] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-neutral-700 py-2 pl-9 pr-9 text-xs focus:outline-none transition-colors duration-200"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-500 hover:text-white cursor-pointer z-10"
              >
                <X className="size-3" />
              </button>
            )}
          </div>

          {/* Grid/List View Toggle */}
          <div className="self-end sm:self-auto">
            <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />
          </div>
        </div>

        {/* Dynamic Layout Listing (Toggles columns layout dynamically) */}
        <LayoutGroup>
          <motion.div
            key={`${viewMode}-${currentPage}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className={cn(
              "grid grid-cols-1 gap-5 sm:gap-6 mt-8",
              viewMode === "grid" ? "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "max-w-3xl mx-auto"
            )}
          >
            {paginatedPosts.map((post, i) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.65,
                  delay: prefersReducedMotion ? 0 : i * 0.05,
                  ease: EASE_OUT_EXPO,
                }}
                className="min-w-0"
              >
                {viewMode === "grid" ? (
                  /* Grid Card View (Vertical) */
                  <BlogCard post={post} />
                ) : (
                  /* List Row View (Horizontal - Chamfered Card Style) */
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group relative flex flex-col select-none p-[1px] transition-all duration-300 ease-out bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-800/60 dark:hover:bg-neutral-600/80 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.5)] w-full"
                    style={{
                      clipPath: "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
                    }}
                  >
                    <div
                      className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 h-full bg-white p-3.5 sm:p-4 transition-colors duration-300 group-hover:bg-neutral-50 dark:bg-[#040404] dark:group-hover:bg-[#080808] overflow-hidden"
                      style={{
                        clipPath: "polygon(0 0, calc(100% - 13.5px) 0, 100% 13.5px, 100% 100%, 13.5px 100%, 0 calc(100% - 13.5px))",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <div className="relative z-10 flex-1 min-w-0 space-y-1.5">
                        {/* Category, Date and Reading Time */}
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 chamfer-btn border border-neutral-200 bg-neutral-100 text-neutral-600 group-hover:border-neutral-300 group-hover:text-neutral-900 dark:border-neutral-800 dark:bg-[#0a0a0a] dark:text-neutral-400 dark:group-hover:border-neutral-700 dark:group-hover:text-white transition-colors duration-200 shrink-0">
                            {post.category}
                          </span>
                          <time className="text-[11px] font-mono text-neutral-500 tracking-tight shrink-0">
                            {post.dateDisplay}
                          </time>
                          <span className="text-neutral-700 font-mono text-[11px]">·</span>
                          <span className="text-[11px] font-mono text-neutral-500">
                            {post.readingTime}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-[15px] sm:text-[15.5px] font-semibold text-neutral-900 dark:text-white tracking-tight line-clamp-2 sm:line-clamp-1 group-hover:text-black dark:group-hover:text-white transition-colors">
                          {post.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-2 sm:line-clamp-1">
                          {post.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9.5px] text-neutral-500 pt-1">
                          {post.tags.map((tag) => (
                            <span key={tag} className="max-w-full truncate">
                              #{tag.toLowerCase().replace(/[^a-z0-9]/g, "")}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="relative z-10 hidden sm:flex items-center gap-1 text-[11px] font-medium text-neutral-500 group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white transition-colors duration-200 shrink-0 pl-4 border-l border-neutral-200 dark:border-neutral-800/60">
                        <span>Read post</span>
                        <ArrowRight className="size-3 text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-white transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                )}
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
              className="flex size-9 sm:size-8 items-center justify-center chamfer-btn border border-neutral-300 bg-white text-neutral-600 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#040404] dark:hover:border-neutral-700 disabled:opacity-30 disabled:pointer-events-none dark:text-neutral-400 dark:hover:text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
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
                        ? "border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-black font-semibold"
                        : "border-neutral-300 bg-white text-neutral-600 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#040404] dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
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
              className="flex size-9 sm:size-8 items-center justify-center chamfer-btn border border-neutral-300 bg-white text-neutral-600 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#040404] dark:hover:border-neutral-700 disabled:opacity-30 disabled:pointer-events-none dark:text-neutral-400 dark:hover:text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              aria-label="Next page"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}

        {/* Empty state */}
        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <Search className="size-6 text-neutral-500 mb-3" />
            <h3 className="text-sm font-semibold text-foreground">No articles found</h3>
            <p className="text-xs text-muted-foreground mt-1 max-w-xs leading-relaxed">
              We couldn&apos;t find any blog posts matching your search query.
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-4 chamfer-btn border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#040404] dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white px-5 py-1.5 text-[10px] font-mono font-bold tracking-widest uppercase transition-colors duration-200 cursor-pointer"
            >
              Clear search
            </button>
          </motion.div>
        )}

        {/* Footer Area with Back Link */}
        <footer className="mt-20 sm:mt-24 pt-8 border-t border-border/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between w-full">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors duration-300 group"
          >
            <ArrowLeft className="size-3.5 group-hover:-translate-x-1 transition-transform duration-300" />
            Back to portfolio
          </Link>
          <span className="text-[10px] font-mono text-muted-foreground/40">
            © {new Date().getFullYear()} Jay Patrick Cano
          </span>
        </footer>
      </motion.div>

      {/* Back to Top button */}
      <ScrollToTop show={showBackToTop} onClick={handleScrollToTop} />
    </main>
  );
}
