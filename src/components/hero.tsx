"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, Download, GitBranch, MapPin, Play, ShieldCheck } from "lucide-react";
import { profile, heroStats, typingPhrases } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/animated-counter";
import { useTyping } from "@/hooks/use-typing";

export function Hero() {
  const typed = useTyping(typingPhrases);

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:pt-40">
      <div className="grid-mask absolute inset-0 z-0" />
      <div className="noise absolute inset-0 z-0" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/7 px-4 py-2 text-sm text-[var(--muted)] backdrop-blur-xl"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_20px_var(--accent)]" />
            {profile.location}
            <MapPin className="h-4 w-4" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-display text-5xl font-semibold leading-[1.02] sm:text-7xl lg:text-8xl"
          >
            {profile.name.split(" ").map((part, index) => (
              <span key={part} className={index === 1 ? "text-gradient block" : "block"}>
                {part}
              </span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-7 max-w-3xl"
          >
            <p className="font-display text-xl text-[var(--foreground)] sm:text-2xl">{profile.role}</p>
            <p className="mt-3 min-h-8 text-lg text-[var(--accent)]">{typed}<span className="animate-pulse">_</span></p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">{profile.tagline}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild size="lg">
              <a href={profile.resume} download>
                <Download className="h-5 w-5" />
                Download Resume
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <GitBranch className="h-5 w-5" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <BriefcaseBusiness className="h-5 w-5" />
                LinkedIn
              </a>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          className="premium-border relative rounded-[8px]"
        >
          <div className="glass-panel overflow-hidden rounded-[8px] p-5">
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div>
                <p className="text-sm text-[var(--muted)]">Automation Command Center</p>
                <p className="font-display text-xl font-semibold">Enterprise Quality Grid</p>
              </div>
              <div className="rounded-full border border-[var(--border)] bg-white/8 p-3">
                <ShieldCheck className="h-5 w-5 text-[var(--accent)]" />
              </div>
            </div>

            <div className="grid gap-3">
              {["Playwright regression matrix", "Accessibility signal scan", "Localization validation queue", "CI stability telemetry"].map(
                (item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.55 + index * 0.12 }}
                    className="flex items-center justify-between rounded-[8px] border border-[var(--border)] bg-white/6 p-4"
                  >
                    <span className="text-sm text-[var(--foreground)]">{item}</span>
                    <span className="flex items-center gap-2 text-xs text-[var(--accent)]">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Live
                    </span>
                  </motion.div>
                ),
              )}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-[8px] border border-[var(--border)] bg-black/18 p-4">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} className="font-display text-3xl font-semibold" />
                  <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
