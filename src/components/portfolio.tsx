"use client";

import Image from "next/image";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";

import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";
import { cn } from "@/lib/utils";
import { SiteNav } from "@/components/layout/site-nav";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { InterestsSection } from "@/components/sections/interests-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { BlogSection } from "@/components/sections/blog-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/layout/footer";
import { IntroLoader } from "@/components/shared/intro-loader";
import {
  profile,
  navItems,
  certifications,
  developmentInterests,
  experience,
  projects,
  blogPosts,
} from "@/lib/portfolio-data";

const smoothScrollEasing = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export function Portfolio() {
  const lenis = useLenis();
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const activeSectionRef = useRef("");
  const showBackToTopRef = useRef(false);
  const metricsRef = useRef<{
    innerHeight: number;
    scrollHeight: number;
    sections: { id: string; top: number }[];
  }>({
    innerHeight: 0,
    scrollHeight: 0,
    sections: [],
  });
  const prefersReducedMotion = useSafeReducedMotion();

  const setActiveSectionSafe = useCallback((next: string) => {
    if (activeSectionRef.current !== next) {
      activeSectionRef.current = next;
      setActiveSection(next);
    }
  }, []);

  const setShowBackToTopSafe = useCallback((next: boolean) => {
    if (showBackToTopRef.current !== next) {
      showBackToTopRef.current = next;
      setShowBackToTop(next);
    }
  }, []);

  // Disable body scroll when loading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading, lenis]);

  const handleScrollToSection = useCallback(
    (sectionId: string) => {
      if (isLoading) return;
      if (sectionId === "#") {
        if (lenis) {
          lenis.scrollTo(0, {
            offset: 0,
            duration: prefersReducedMotion ? 0 : 1.5,
            easing: smoothScrollEasing,
          });
        } else {
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        }
        setActiveSectionSafe("");
        return;
      }
      const cleanId = sectionId.replace("#", "");
      const element = document.getElementById(cleanId);
      if (element) {
        if (lenis) {
          lenis.scrollTo(element, {
            offset: -64,
            duration: prefersReducedMotion ? 0 : 1.5,
            easing: smoothScrollEasing,
          });
        } else {
          element.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        }
        setActiveSectionSafe(cleanId);
      }
    },
    [isLoading, lenis, prefersReducedMotion, setActiveSectionSafe]
  );

  // Support deep links (hash navigation) once the intro loader finishes
  useEffect(() => {
    if (isLoading || typeof window === "undefined") return;
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      const timer = window.setTimeout(() => {
        handleScrollToSection(hash);
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [isLoading, handleScrollToSection]);

  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 110,
    damping: 28,
    mass: 0.2,
    restDelta: 0.5,
  });
  const watermarkOpacity = useTransform(smoothScrollY, [800, 1200], [0, 0.035]);
  const watermarkRotate = useTransform(smoothScrollY, [0, 3000], [-12, 6]);
  const watermarkY = useTransform(smoothScrollY, [0, 3000], [-64, 40]);

  useEffect(() => {
    if (isLoading) return;

    const measureSections = () => {
      const sections: { id: string; top: number }[] = [];
      for (const item of navItems) {
        const id = item.href.replace("#", "");
        const el = document.getElementById(id);
        if (el) {
          sections.push({ id, top: el.offsetTop });
        }
      }
      metricsRef.current = {
        innerHeight: window.innerHeight,
        scrollHeight: document.documentElement.scrollHeight,
        sections,
      };
    };

    const onScroll = () => {
      const y = window.scrollY;
      setShowBackToTopSafe(y > 720);

      // When near top, activate Home
      if (y < 180) {
        setActiveSectionSafe("");
        return;
      }

      const { innerHeight, scrollHeight, sections } = metricsRef.current;

      // When near page bottom, activate last section (Contact)
      if (scrollHeight > 0 && innerHeight + y >= scrollHeight - 100 && sections.length > 0) {
        setActiveSectionSafe(sections[sections.length - 1].id);
        return;
      }

      // Check cached section offsets in document order (zero DOM reflows during scroll)
      const probeY = y + Math.min(innerHeight * 0.35, 280);
      let current = "";

      for (let i = 0; i < sections.length; i++) {
        if (sections[i].top <= probeY) {
          current = sections[i].id;
        } else {
          break;
        }
      }

      if (current) {
        setActiveSectionSafe(current);
      }
    };

    measureSections();
    onScroll();

    const handleResize = () => {
      measureSections();
      onScroll();
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        measureSections();
      });
      resizeObserver.observe(document.body);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
    };
  }, [isLoading, setActiveSectionSafe, setShowBackToTopSafe]);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <IntroLoader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <SiteNav
          activeSection={activeSection}
          onNavItemClick={handleScrollToSection}
        />
      )}

      <motion.button
        type="button"
        aria-label="Back to top"
        onClick={() => handleScrollToSection("#")}
        initial={false}
        animate={!isLoading && showBackToTop ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "group fixed bottom-6 right-6 z-30 hidden md:flex size-9 items-center justify-center chamfer-btn border border-neutral-300 bg-white/90 text-neutral-700 hover:border-neutral-400 hover:text-black hover:bg-neutral-100 shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:border-neutral-800 dark:bg-[#0a0a0a]/90 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:bg-[#121212] dark:hover:text-white dark:shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 active:scale-95 focus-visible:ring-1 focus-visible:ring-foreground focus-visible:outline-hidden cursor-pointer will-change-transform transform-gpu",
          (!showBackToTop || isLoading) && "pointer-events-none"
        )}
      >
        <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </motion.button>

      <main className="relative isolate min-h-screen overflow-hidden bg-background">
        {/* Subtle fixed background watermark GZ logo on the top right side, slanted (rotated) and fades in on scroll */}
        <motion.div
          className="fixed -right-24 -top-16 -z-20 pointer-events-none select-none will-change-transform transform-gpu"
          style={{
            opacity: watermarkOpacity,
            rotate: watermarkRotate,
            y: watermarkY,
          }}
          aria-hidden="true"
        >
          <div className="relative w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] md:w-[680px] md:h-[680px] lg:w-[820px] lg:h-[820px] aspect-square">
            <Image
              src="/Ground Zero-ink.png"
              alt=""
              fill
              unoptimized
              /* Ink is white: invert to near-black in light mode so it stays a subtle watermark on white. */
              className="object-contain grayscale invert dark:invert-0"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isLoading ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 0.88, 0.26, 1] }}
        >
          <HeroSection
            onScrollToSection={handleScrollToSection}
            isReady={!isLoading}
          />

          <AboutSection />

          <InterestsSection />

          <ProjectsSection />

          <BlogSection />

          <ExperienceSection />

          <CertificationsSection />

          <ContactSection />

          <Footer />
        </motion.div>

      {/* Semantic summary block for search engines and screen readers */}
      <section className="sr-only" aria-hidden="false" itemScope itemType="https://schema.org/Person">
        <meta itemProp="name" content={profile.name} />
        <meta itemProp="alternateName" content={profile.handle} />
        <meta itemProp="jobTitle" content={profile.title} />
        <meta itemProp="url" content="https://jaypatrickcano.dev" />
        <meta itemProp="email" content={profile.email} />
        <meta itemProp="image" content="https://jaypatrickcano.dev/images/og-hero.png" />

        <header>
          <h2>{profile.name} ({profile.handle}) | Software Developer</h2>
          <p itemProp="description">
            Jay Patrick Cano, known online as 0xp47, is a software developer based in Maasin City, Southern Leyte, Philippines.
            He independently builds web applications, mobile tools, automation scripts, and AI experiments, maintains the GroundZero Community open-source group, and collaborates with peers in CodeTriad Solutions.
            Alongside software engineering, he studies business and entrepreneurship with the long-term goal of creating independent technology products.
          </p>
        </header>

        <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
          <meta itemProp="addressLocality" content="Maasin City" />
          <meta itemProp="addressRegion" content="Southern Leyte" />
          <meta itemProp="addressCountry" content="Philippines" />
        </div>

        <article>
          <h3>Areas of Development</h3>
          <dl>
            {developmentInterests.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.description}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article>
          <h3>Selected Projects</h3>
          <ul>
            {projects.slice(0, 8).map((project) => (
              <li key={project.name}>
                <strong>{project.displayName}</strong> ({project.status}): {project.description}
              </li>
            ))}
          </ul>
        </article>

        <article>
          <h3>Tools &amp; Technologies</h3>
          <table>
            <thead><tr><th>Area</th><th>Technologies</th></tr></thead>
            <tbody>
              <tr><td>Frontend</td><td>React, Next.js, TypeScript, Tailwind CSS, Framer Motion</td></tr>
              <tr><td>Backend</td><td>Node.js, Express, Python, FastAPI, PHP</td></tr>
              <tr><td>Mobile</td><td>React Native, Expo</td></tr>
              <tr><td>Databases</td><td>PostgreSQL, MongoDB, SQLite, Prisma, Supabase</td></tr>
              <tr><td>DevOps &amp; Cloud</td><td>Docker, Vercel, AWS, GitHub Actions</td></tr>
              <tr><td>Tools</td><td>Git, GitHub, Figma, Linux</td></tr>
            </tbody>
          </table>
        </article>

        <article>
          <h3>Background &amp; Initiatives</h3>
          <ul>
            {experience.map((item) => (
              <li key={`${item.company}-${item.duration}`}>
                <strong>{item.position}</strong> at {item.company} ({item.duration}). {item.description}
              </li>
            ))}
          </ul>
        </article>

        <article>
          <h3>Blog &amp; Writing</h3>
          <ul>
            {blogPosts.slice(0, 6).map((post) => (
              <li key={post.slug}>
                <strong>{post.title}</strong>: {post.description}
              </li>
            ))}
          </ul>
        </article>

        <article>
          <h3>Certifications &amp; Credentials</h3>
          <p>Verified credentials completed through Anthropic Academy and Cisco Networking Academy:</p>
          <ul>
            {certifications.map((c) => (
              <li key={c.id}>
                <strong>{c.title}</strong> ({c.issuer}, {new Date(c.issueDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}). {c.category}. <a href={c.badgeUrl}>Verify credential</a>
              </li>
            ))}
          </ul>
        </article>

        <aside>
          <h3>Frequently Asked Questions</h3>

          <details>
            <summary>Who is Jay Patrick Cano (0xp47)?</summary>
            <p>Jay Patrick Cano, known online as 0xp47, is a software developer based in Maasin City, Southern Leyte, Philippines. He builds web apps, mobile tools, and open-source projects while studying business and product building.</p>
          </details>

          <details>
            <summary>What kind of software does Jay Patrick Cano build?</summary>
            <p>He builds web applications with React, Next.js, and TypeScript, mobile apps with React Native and Expo, backend APIs and local-first databases, utility scripts, and machine learning experiments in Python and PyTorch.</p>
          </details>

          <details>
            <summary>What notable projects has Jay Patrick Cano worked on?</summary>
            <p>Projects include LeafSense Mobile (plant disease detection app), POS and Inventory System (local network retail checkout and stock tracker), HireHub PH (Philippine job board), Sparse MoE LLM From Scratch (PyTorch language model study), and Unified API Server (FastAPI utility hub).</p>
          </details>

          <details>
            <summary>What certifications does Jay Patrick Cano hold?</summary>
            <p>He holds {certifications.length} verified credentials from Anthropic Academy and Cisco Networking Academy covering AI development, Python, JavaScript, and cybersecurity fundamentals.</p>
          </details>

          <details>
            <summary>How can someone connect with Jay Patrick Cano?</summary>
            <p>You can reach him by email at hello@jaypatrickcano.dev, follow his open-source work on GitHub at github.com/0xp47, or connect on LinkedIn at linkedin.com/in/0xp47.</p>
          </details>
        </aside>

        <nav aria-label="Profile links">
          <h3>Links</h3>
          <ul>
            <li><a href={profile.github} itemProp="sameAs">GitHub (github.com/0xp47)</a></li>
            <li><a href={profile.linkedin} itemProp="sameAs">LinkedIn (linkedin.com/in/0xp47)</a></li>
            <li><a href={profile.credly} itemProp="sameAs">Credly Badges (credly.com/users/0xp47/badges)</a></li>
            <li><a href={profile.instagram} itemProp="sameAs">Instagram (instagram.com/0xp47)</a></li>
            <li><a href={profile.facebook} itemProp="sameAs">Facebook (facebook.com/0xp47)</a></li>
          </ul>
        </nav>
      </section>
    </main>
  </>
  );
}
