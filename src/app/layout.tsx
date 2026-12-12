import type { Metadata } from "next";
import type { Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import certificationsData from "@/lib/certifications.json";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jaypatrickcano.dev"),
  title: {
    default: "Jay Patrick Cano (0xp47) | Software Developer",
    template: "%s | Jay Patrick Cano",
  },
  description:
    "Personal site of Jay Patrick Cano (0xp47), a software developer in the Philippines building web apps, mobile tools, and open-source projects.",
  keywords: [
    "Jay Patrick Cano",
    "0xp47",
    "0xp47 GitHub",
    "Software Developer Philippines",
    "Software Developer Maasin City",
    "LeafSense Mobile",
    "POS and Inventory System",
    "HireHub PH",
    "GroundZero Community",
    "CodeTriad Solutions",
    "React Native",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "Open Source",
    "Anthropic Academy",
    "Cisco Networking Academy",
    "Credly 0xp47",
  ],
  authors: [{ name: "Jay Patrick Cano" }],
  creator: "Jay Patrick Cano",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Jay Patrick Cano (0xp47) | Software Developer",
    description:
      "Personal site of Jay Patrick Cano (0xp47), a software developer in the Philippines building web apps, mobile tools, and open-source projects.",
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: "Jay Patrick Cano",
    images: [
      {
        url: "/images/og-hero.png",
        width: 1200,
        height: 630,
        alt: "Jay Patrick Cano (0xp47) | Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay Patrick Cano (0xp47) | Software Developer",
    description:
      "Personal site of Jay Patrick Cano (0xp47), a software developer in the Philippines building web apps, mobile tools, and open-source projects.",
    site: "@0xp47",
    creator: "@0xp47",
    images: [
      {
        url: "/images/og-hero.png",
        width: 1200,
        height: 630,
        alt: "Jay Patrick Cano (0xp47) | Software Developer",
      },
    ],
  },
  facebook: {
    appId: "966242223397117",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: "#09090b",
};

// Restores the persisted theme before first paint (prevents a dark→light flash).
// Same pattern documented in Next.js "preventing flash before hydration".
const themeRestoreScript = `try{var t=localStorage.getItem("0xp47-theme");if(t==="light"){document.documentElement.classList.remove("dark")}else if(t==="dark"){document.documentElement.classList.add("dark")}}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Jay Patrick Cano",
  "alternateName": ["Pat", "0xp47"],
  "jobTitle": "Software Developer",
  "url": "https://jaypatrickcano.dev",
  "image": "https://avatars.githubusercontent.com/u/76643867?v=4",
  "sameAs": [
    "https://github.com/0xp47",
    "https://www.linkedin.com/in/0xp47",
    "https://www.credly.com/users/0xp47/badges",
    "https://www.instagram.com/0xp47",
    "https://www.facebook.com/0xp47"
  ],
  "email": "hello@jaypatrickcano.dev",
  "description": "Software developer in Maasin City, Philippines building web apps, mobile utilities, open-source tools, and AI experiments while studying business and product building.",
  "hasCredential": certificationsData.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.title,
    credentialCategory: "Digital Badge",
    recognizedBy: {
      "@type": "Organization",
      name: c.organization || c.issuer,
    },
    url: c.badgeUrl,
  })),
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Maasin City",
    "addressRegion": "Southern Leyte",
    "addressCountry": "Philippines"
  },
  "hasOccupation": {
    "@type": "Occupation",
    "name": "Software Developer",
    "occupationLocation": {
      "@type": "Country",
      "name": "Philippines"
    }
  },
  "memberOf": [
    {
      "@type": "Organization",
      "name": "GroundZero Community",
      "url": "https://github.com/GroundZero-Community"
    },
    {
      "@type": "Organization",
      "name": "Hall of Codes",
      "url": "https://github.com/hallofcodes"
    },
    {
      "@type": "Organization",
      "name": "CodeTriad Solutions",
      "url": "https://github.com/CodetriadSolutions"
    }
  ],
  "knowsAbout": [
    "Software Development",
    "Web Applications",
    "Mobile Application Development",
    "Python",
    "FastAPI",
    "JavaScript",
    "TypeScript",
    "Next.js",
    "React",
    "React Native",
    "Expo",
    "PHP",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "PostgreSQL",
    "MongoDB",
    "SQLite",
    "Prisma",
    "Supabase",
    "Docker",
    "Vercel",
    "Git",
    "GitHub",
    "Linux",
    "API Development",
    "Automation Scripts"
  ],
  "knowsLanguage": [
    {
      "@type": "Language",
      "name": "English"
    },
    {
      "@type": "Language",
      "name": "Filipino"
    }
  ]
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Jay Patrick Cano | Software Developer",
  "alternateName": "0xp47",
  "url": "https://jaypatrickcano.dev",
  "description": "Personal site of Jay Patrick Cano (0xp47), a software developer based in the Philippines sharing projects, experiments, and writing.",
  "author": {
    "@type": "Person",
    "name": "Jay Patrick Cano"
  },
  "inLanguage": "en-US"
};

const projectsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Software Projects by Jay Patrick Cano",
  "itemListElement": [
    {
      "@type": "SoftwareApplication",
      "position": 1,
      "name": "LeafSense Mobile",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Android, iOS",
      "description": "Mobile app that checks plant leaf photos for common crop diseases using a convolutional neural network and a FastAPI backend.",
      "author": { "@type": "Person", "name": "Jay Patrick Cano" }
    },
    {
      "@type": "SoftwareApplication",
      "position": 2,
      "name": "POS and Inventory System",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web (LAN)",
      "description": "Local-network checkout and inventory tracker designed for hardware and retail stores using Next.js, Prisma, and SQLite.",
      "author": { "@type": "Person", "name": "Jay Patrick Cano" }
    },
    {
      "@type": "SoftwareApplication",
      "position": 3,
      "name": "HireHub PH",
      "applicationCategory": "WebApplication",
      "operatingSystem": "Web",
      "description": "Job board web application built for the Philippines with role listings, applicant tracking, and direct messaging.",
      "author": { "@type": "Person", "name": "Jay Patrick Cano" }
    },
    {
      "@type": "SoftwareApplication",
      "position": 4,
      "name": "Sparse MoE LLM From Scratch",
      "applicationCategory": "DeveloperApplication",
      "operatingSystem": "Linux, Windows, macOS",
      "description": "PyTorch implementation of a Sparse Mixture-of-Experts language model built from scratch to study modern transformer architecture.",
      "codeRepository": "https://github.com/0xp47/moe-llm-from-scratch",
      "author": { "@type": "Person", "name": "Jay Patrick Cano" }
    },
    {
      "@type": "SoftwareApplication",
      "position": 5,
      "name": "Unified API Server",
      "applicationCategory": "DeveloperApplication",
      "operatingSystem": "Linux, Windows, macOS",
      "description": "FastAPI utility server that groups speech synthesis, media downloads, and QR code tools behind one local API.",
      "codeRepository": "https://github.com/0xp47/Unified-API-Server",
      "author": { "@type": "Person", "name": "Jay Patrick Cano" }
    }
  ]
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Who is Jay Patrick Cano (0xp47)?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Jay Patrick Cano, known online as 0xp47, is a software developer based in Maasin City, Southern Leyte, Philippines. He independently builds web apps, mobile tools, and open-source projects while studying business and product building."
      }
    },
    {
      "@type": "Question",
      "name": "What kind of software does Jay Patrick Cano build?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "He builds web applications with React, Next.js, and TypeScript, mobile apps with React Native and Expo, backend APIs and local-first databases, utility scripts, and machine learning experiments in Python and PyTorch."
      }
    },
    {
      "@type": "Question",
      "name": "What notable projects has Jay Patrick Cano worked on?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Projects include LeafSense Mobile (plant disease detection app), POS and Inventory System (local network retail checkout and stock tracker), HireHub PH (Philippine job board), Sparse MoE LLM From Scratch (PyTorch language model study), and Unified API Server (FastAPI utility hub)."
      }
    },
    {
      "@type": "Question",
      "name": "What is Jay Patrick Cano currently learning and working toward?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Alongside software development, he is studying business fundamentals and entrepreneurship with the long-term goal of creating independent technology products and ventures."
      }
    },
    {
      "@type": "Question",
      "name": "How can someone connect with Jay Patrick Cano?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can reach Jay Patrick Cano by email at hello@jaypatrickcano.dev, follow his open-source projects on GitHub at github.com/0xp47, or connect on LinkedIn at linkedin.com/in/0xp47."
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeRestoreScript }} />
        <Providers>
          {children}
          <ThemeToggle />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </body>
    </html>
  );
}
