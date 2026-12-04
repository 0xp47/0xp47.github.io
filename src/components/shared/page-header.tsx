"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  backHref: string;
  backLabel: string;
  rightLabel: string;
}

export function PageHeader({ backHref, backLabel, rightLabel }: PageHeaderProps) {
  return (
    <header className="mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border/10 pb-4">
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors duration-300 group"
      >
        <ArrowLeft className="size-3.5 group-hover:-translate-x-1 transition-transform duration-300" />
        {backLabel}
      </Link>
      <span className="hidden sm:inline font-mono text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest text-right">
        {rightLabel}
      </span>
    </header>
  );
}
