"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, Download, GitBranch } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["DRDO", "#drdo"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="fixed left-0 right-0 top-4 z-50 px-4"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 py-2 shadow-2xl backdrop-blur-2xl">
        <a href="#hero" className="flex min-w-0 items-center gap-3 px-2" aria-label="Go to hero section">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] text-sm font-bold text-[#041018]">
            MD
          </span>
          <span className="hidden font-display text-sm font-semibold sm:block">Manisha Dungdung</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-3 py-2 text-sm text-[var(--muted)] transition hover:bg-white/8 hover:text-[var(--foreground)]"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="GitHub">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <GitBranch className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="LinkedIn">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <BriefcaseBusiness className="h-4 w-4" />
            </a>
          </Button>
          <ThemeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={profile.resume} download>
              <Download className="h-4 w-4" />
              Resume
            </a>
          </Button>
        </div>
      </nav>
    </motion.header>
  );
}
