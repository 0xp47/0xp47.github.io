"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Share2,
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLenis } from "lenis/react";
import { blogPosts, type BlogPost } from "@/lib/portfolio-data";
import { marked } from "marked";
import { BlogCard } from "@/components/shared/blog-card";
import { ScrollToTop } from "@/components/shared/scroll-to-top";
import { EASE_OUT_EXPO } from "@/lib/animation-variants";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

const smoothScrollEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

function parseContent(content: string): string {
  try {
    return marked.parse(content, { async: false }) as string;
  } catch {
    return content;
  }
}

export function BlogPostPage({ post }: { post: BlogPost }) {
  const lenis = useLenis();
  const prefersReducedMotion = useSafeReducedMotion();
  const [copied, setCopied] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const articleRef = useRef<HTMLDivElement>(null);

  // Reading progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Calculate sorted posts, previous/next, and related posts
  const sortedPosts = useMemo(() => {
    return [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
  }, []);

  const currentIndex = sortedPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? sortedPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < sortedPosts.length - 1 ? sortedPosts[currentIndex + 1] : null;

  // 2 related posts (prefer matching category or different from current)
  const relatedPosts = useMemo(() => {
    const sameCategory = sortedPosts.filter(
      (p) => p.slug !== post.slug && p.category === post.category
    );
    const otherCategory = sortedPosts.filter(
      (p) => p.slug !== post.slug && p.category !== post.category
    );
    return [...sameCategory, ...otherCategory].slice(0, 3);
  }, [sortedPosts, post]);

  // Code block copy buttons enhancement
  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;

    const preElements = article.querySelectorAll("pre");
    preElements.forEach((pre) => {
      if (pre.parentElement?.classList.contains("code-block-wrapper")) return;

      const wrapper = document.createElement("div");
      wrapper.className = "code-block-wrapper relative group my-6";

      pre.parentNode?.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      const copyButton = document.createElement("button");
      copyButton.className =
        "absolute right-3 top-3 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider rounded bg-neutral-900/90 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700/80 opacity-0 group-hover:opacity-100 focus:opacity-100 transition duration-200 select-none cursor-pointer flex items-center gap-1.5 shadow-sm";
      copyButton.innerHTML = "<span>Copy</span>";

      copyButton.addEventListener("click", async () => {
        const codeText = pre.querySelector("code")?.innerText || pre.innerText;
        try {
          await navigator.clipboard.writeText(codeText.trim());
          copyButton.innerHTML = "<span class='text-foreground font-bold'>Copied!</span>";
          copyButton.classList.add("border-foreground/40");
          setTimeout(() => {
            copyButton.innerHTML = "<span>Copy</span>";
            copyButton.classList.remove("border-foreground/40");
          }, 2000);
        } catch (err) {
          console.error("Failed to copy code:", err);
        }
      });

      wrapper.appendChild(copyButton);
    });

    // Keep wide tables inside the reading column on small screens.
    const tables = article.querySelectorAll("table");
    tables.forEach((table) => {
      if (table.parentElement?.classList.contains("table-scroll-wrapper")) return;

      const wrapper = document.createElement("div");
      wrapper.className = "table-scroll-wrapper -mx-1 overflow-x-auto px-1";

      table.parentNode?.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
  }, [post]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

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

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="relative isolate min-h-screen bg-background text-foreground flex flex-col justify-between">
      {/* Reading Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-neutral-900 dark:bg-white origin-left z-50 shadow-[0_0_12px_rgba(0,0,0,0.4)] dark:shadow-[0_0_12px_rgba(255,255,255,0.8)]"
        style={{ scaleX }}
      />

      {/* Background Ambience: Subtle technical grid */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03] [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:32px_32px]"
        aria-hidden="true"
      />

      {/* Top Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200 dark:border-neutral-800/80 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1100px] items-center justify-between gap-3 px-4 pr-12 sm:px-6 sm:pr-14 lg:px-8 md:pr-0">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400">
            <Link href="/" className="hover:text-foreground transition-colors shrink-0">
              0xp47
            </Link>
            <span className="text-neutral-400 dark:text-neutral-600 shrink-0">/</span>
            <Link href="/blog/" className="hover:text-foreground transition-colors shrink-0">
              Blog
            </Link>
            <span className="hidden sm:inline text-neutral-400 dark:text-neutral-600 shrink-0">/</span>
            <span className="hidden sm:inline text-foreground/80 font-medium truncate max-w-[120px] sm:max-w-none">
              {post.category}
            </span>
          </nav>

          {/* Actions: Share & Back to Blog */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 chamfer-btn border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400 hover:text-black hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#040404] dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:text-white px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              title="Copy article link"
              aria-label="Copy article link"
            >
              {copied ? (
                <>
                  <Check className="size-3 text-foreground" />
                  <span className="text-foreground">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="size-3" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>

            <Link
              href="/blog/"
              className="group inline-flex items-center gap-1.5 chamfer-btn border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400 hover:text-black hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#040404] dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-[#0a0a0a] dark:hover:text-white px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span className="hidden sm:inline">All Articles</span>
              <span className="sm:hidden">Articles</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Article Content Container */}
      <div className="mx-auto max-w-[820px] w-full px-4 sm:px-6 py-10 sm:py-16 flex-grow">
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: EASE_OUT_EXPO }}
        >
          {/* Header Area */}
          <header className="mb-10 sm:mb-12">
            {/* Category Pill */}
            <div className="flex items-center gap-2 mb-4 font-mono">
              <span className="inline-flex items-center px-2.5 py-1 chamfer-btn border border-neutral-200 bg-neutral-100 text-neutral-700 dark:border-neutral-800 dark:bg-[#121212] dark:text-neutral-300 text-[9.5px] font-bold uppercase tracking-wider">
                {post.category}
              </span>
            </div>

            {/* Article Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.14] text-balance mb-4">
              {post.title}
            </h1>

            {/* Subtitle / Excerpt */}
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed text-pretty font-light mb-8">
              {post.description}
            </p>

            {/* Author and Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-neutral-200 dark:border-neutral-800/80">
              {/* Author Info */}
              <Link
                href="/"
                className="group flex items-center gap-3 select-none"
              >
                <div className="relative size-10 rounded-full overflow-hidden border border-neutral-300 dark:border-neutral-700 bg-neutral-900 shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/images/me-thumbnail.png"
                    alt="Jay Patrick Cano"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-xs font-semibold text-neutral-900 group-hover:text-black dark:text-white dark:group-hover:text-neutral-200 transition-colors">
                    Jay Patrick Cano
                  </div>
                  <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
                    Full-Stack Engineer // 0xp47
                  </div>
                </div>
              </Link>

              {/* Publication Meta: Date & Read Time */}
              <div className="flex items-center gap-4 font-mono text-[10.5px] text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-neutral-500" />
                  {post.dateDisplay}
                </span>
                <span className="text-neutral-400 dark:text-neutral-700">·</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5 text-neutral-500" />
                  {post.readingTime}
                </span>
              </div>
            </div>
          </header>

          {/* Article Body Content */}
          <div
            ref={articleRef}
            className="article-body max-w-none"
            dangerouslySetInnerHTML={{ __html: parseContent(post.content) }}
          />

          {/* Article Footer: Tags & Share */}
          <div className="mt-14 pt-8 border-t border-neutral-200 dark:border-neutral-800/80">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500 mr-1">
                  Tags:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2 py-0.5 chamfer-btn border border-neutral-200 bg-neutral-100 text-neutral-600 dark:border-neutral-800 dark:bg-[#101012] dark:text-neutral-400 font-mono text-[9px] uppercase tracking-wider"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Share actions */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 chamfer-btn border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400 hover:text-black hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#121212] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="size-3 text-foreground" />
                      <span className="text-foreground font-bold">Copied URL</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Previous / Next Article Navigation Cards */}
          {(prevPost || nextPost) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800/80">
              {/* Previous Post */}
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="group relative select-none p-[1px] transition-all duration-300 ease-out bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-800/60 dark:hover:bg-neutral-600/80 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.5)]"
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
                  }}
                >
                  <div
                    className="flex flex-col justify-between p-4 sm:p-5 bg-white transition-colors duration-300 group-hover:bg-neutral-50 dark:bg-[#040404] dark:group-hover:bg-[#080808] h-full"
                    style={{
                      clipPath: "polygon(0 0, calc(100% - 11.5px) 0, 100% 11.5px, 100% 100%, 11.5px 100%, 0 calc(100% - 11.5px))",
                    }}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-widest text-neutral-500 mb-2">
                      <ChevronLeft className="size-3 transition-transform duration-300 group-hover:-translate-x-1" />
                      <span>Previous Article</span>
                    </div>
                    <h4 className="text-sm font-semibold text-neutral-900 group-hover:text-black dark:text-white dark:group-hover:text-neutral-200 transition-colors line-clamp-2">
                      {prevPost.title}
                    </h4>
                    <div className="mt-3 font-mono text-[9px] text-neutral-500">
                      {prevPost.dateDisplay} · {prevPost.readingTime}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {/* Next Post */}
              {nextPost ? (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="group relative select-none p-[1px] transition-all duration-300 ease-out bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-800/60 dark:hover:bg-neutral-600/80 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.5)] text-left sm:text-right"
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
                  }}
                >
                  <div
                    className="flex flex-col justify-between p-4 sm:p-5 bg-white transition-colors duration-300 group-hover:bg-neutral-50 dark:bg-[#040404] dark:group-hover:bg-[#080808] h-full"
                    style={{
                      clipPath: "polygon(0 0, calc(100% - 11.5px) 0, 100% 11.5px, 100% 100%, 11.5px 100%, 0 calc(100% - 11.5px))",
                    }}
                  >
                    <div className="flex items-center justify-start sm:justify-end gap-1.5 font-mono text-[9px] font-bold uppercase tracking-widest text-neutral-500 mb-2">
                      <span>Next Article</span>
                      <ChevronRight className="size-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                    <h4 className="text-sm font-semibold text-neutral-900 group-hover:text-black dark:text-white dark:group-hover:text-neutral-200 transition-colors line-clamp-2">
                      {nextPost.title}
                    </h4>
                    <div className="mt-3 font-mono text-[9px] text-neutral-500">
                      {nextPost.dateDisplay} · {nextPost.readingTime}
                    </div>
                  </div>
                </Link>
              ) : (
                <div />
              )}
            </div>
          )}

          {/* Related Articles Section */}
          {relatedPosts.length > 0 && (
            <section className="mt-16 pt-10 border-t border-neutral-200 dark:border-neutral-800/80">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                  <Sparkles className="size-3 text-neutral-400" />
                  <span>Recommended Reading</span>
                </div>
                <Link
                  href="/blog/"
                  className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 hover:text-foreground transition-colors"
                >
                  View All ({blogPosts.length}) →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <BlogCard key={relatedPost.slug} post={relatedPost} />
                ))}
              </div>
            </section>
          )}
        </motion.article>

        {/* Footer Area with Back Link */}
        <footer className="mt-20 pt-8 border-t border-neutral-200 dark:border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400 hover:text-foreground transition-colors duration-300 group"
          >
            <ArrowLeft className="size-3.5 group-hover:-translate-x-1 transition-transform duration-300" />
            Back to all articles
          </Link>
          <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-600">
            © {new Date().getFullYear()} Jay Patrick Cano (0xp47).
          </span>
        </footer>
      </div>

      {/* Back to Top button */}
      <ScrollToTop show={showBackToTop} onClick={handleScrollToTop} />
    </main>
  );
}
