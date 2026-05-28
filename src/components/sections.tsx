"use client";

import { motion } from "framer-motion";
import { type FormEvent, useState } from "react";
import { ArrowUpRight, AlertCircle, CheckCircle2, GitBranch, Loader2, Radar, ScanLine, Send } from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SectionShell } from "@/components/section-shell";
import {
  aboutHighlights,
  aboutStats,
  achievements,
  drdo,
  experience,
  profile,
  projects,
  skillCategories,
  socials,
} from "@/lib/portfolio-data";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.65, ease: "easeOut" as const },
};

export function AboutSection() {
  return (
    <SectionShell id="about" eyebrow="About" title="Enterprise automation with a backend engineering trajectory.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div {...reveal} className="glass-panel rounded-[8px] p-6 sm:p-8">
          <p className="text-lg leading-9 text-[var(--muted)]">
            Manisha builds reliable automation systems inside enterprise product environments, with deep focus on
            Playwright frameworks, CI/CD workflows, accessibility validation, localization testing, Linux
            troubleshooting, and production support. Her work connects quality engineering with software delivery,
            helping teams ship complex application behavior with clearer signals and stronger regression confidence.
          </p>
          <p className="mt-5 text-lg leading-9 text-[var(--muted)]">
            She is actively moving toward scalable backend systems, cloud-native engineering, and API development,
            bringing the discipline of automation, debugging, and cross-functional collaboration into service-oriented
            software work.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {aboutStats.map((stat) => (
              <div key={stat.label} className="rounded-[8px] border border-[var(--border)] bg-white/6 p-4">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} className="font-display text-3xl font-semibold" />
                <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-4">
          {aboutHighlights.map((item, index) => (
            <motion.div
              key={item.title}
              {...reveal}
              transition={{ duration: 0.65, delay: index * 0.08, ease: "easeOut" }}
              className="group premium-border rounded-[8px]"
            >
              <Card className="relative overflow-hidden p-6 transition duration-300 group-hover:-translate-y-1">
                <div className="absolute right-0 top-0 h-28 w-28 bg-[radial-gradient(circle,rgba(79,227,193,0.18),transparent_68%)]" />
                <item.icon className="mb-5 h-8 w-8 text-[var(--accent)]" />
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-7 text-[var(--muted)]">{item.body}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function ExperienceSection() {
  return (
    <SectionShell id="experience" eyebrow="Current Work" title="NICE experience, presented as an enterprise delivery system.">
      <motion.div {...reveal} className="premium-border rounded-[8px]">
        <Card className="overflow-hidden p-0">
          <div className="grid border-b border-[var(--border)] lg:grid-cols-[0.8fr_1.2fr]">
            <div className="border-b border-[var(--border)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="text-sm uppercase tracking-[0.24em] text-[var(--accent)]">{experience.period}</p>
              <h3 className="mt-3 font-display text-3xl font-semibold">{experience.company}</h3>
              <p className="mt-2 text-xl text-[var(--foreground)]">{experience.role}</p>
              <p className="mt-5 leading-8 text-[var(--muted)]">{experience.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {experience.badges.map((badge) => (
                  <span key={badge} className="rounded-full border border-[var(--border)] bg-white/7 px-3 py-1 text-xs text-[var(--muted)]">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid gap-3 p-6 sm:grid-cols-3 sm:p-8">
              {experience.metrics.map((metric) => (
                <div key={metric.label} className="rounded-[8px] border border-[var(--border)] bg-white/6 p-5">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} className="font-display text-4xl font-semibold text-gradient" />
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="relative">
              <div className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-[linear-gradient(var(--accent),var(--accent-2),transparent)]" />
              <div className="grid gap-5">
                {experience.items.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className="relative pl-12"
                  >
                    <span className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-[var(--accent)] bg-[var(--background)] text-xs font-semibold text-[var(--accent)]">
                      {index + 1}
                    </span>
                    <div className="rounded-[8px] border border-[var(--border)] bg-white/5 p-4">
                      <p className="leading-7 text-[var(--foreground)]">{item}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </SectionShell>
  );
}

export function DrdoSection() {
  return (
    <SectionShell id="drdo" eyebrow="Research Internship" title="DRDO image-processing work with a research-lab aesthetic.">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <motion.div {...reveal} className="premium-border rounded-[8px]">
          <Card className="relative min-h-[420px] overflow-hidden p-6 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,rgba(79,227,193,0.16),transparent_32%),radial-gradient(circle_at_76%_62%,rgba(242,195,107,0.14),transparent_30%)]" />
            <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--accent)] opacity-40 shadow-[0_0_28px_var(--accent)]" />
            <motion.div
              aria-hidden="true"
              animate={{ y: ["-10%", "110%"] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-16 bg-[linear-gradient(180deg,transparent,rgba(79,227,193,0.18),transparent)]"
            />
            <div className="relative z-10">
              <Radar className="h-10 w-10 text-[var(--accent)]" />
              <h3 className="mt-8 font-display text-3xl font-semibold">{drdo.title}</h3>
              <p className="mt-2 text-lg text-[var(--accent-3)]">{drdo.subtitle}</p>
              <p className="mt-6 max-w-2xl text-lg leading-9 text-[var(--muted)]">{drdo.body}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {drdo.badges.map((badge) => (
                  <span key={badge} className="rounded-full border border-[var(--border)] bg-black/20 px-3 py-1 text-xs text-[var(--foreground)]">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div {...reveal} transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }} className="grid gap-4">
          {["Feature extraction pipeline", "Linux batch processing", "Defense imagery workflow", "Research collaboration loop"].map((item) => (
            <Card key={item} className="flex items-center gap-4 p-5">
              <ScanLine className="h-6 w-6 text-[var(--accent)]" />
              <span className="font-medium">{item}</span>
            </Card>
          ))}
        </motion.div>
      </div>
    </SectionShell>
  );
}

export function SkillsSection() {
  return (
    <SectionShell id="skills" eyebrow="Capabilities" title="A practical skill matrix for automation, cloud, backend, and delivery.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            {...reveal}
            transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
            whileHover={{ y: -6 }}
          >
            <Card className="h-full p-6">
              <category.icon className="h-8 w-8 text-[var(--accent)]" />
              <h3 className="mt-5 font-display text-xl font-semibold">{category.title}</h3>
              <div className="mt-6 grid gap-4">
                {category.skills.map(([skill, level]) => (
                  <div key={skill}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span>{skill}</span>
                      <span className="text-[var(--muted)]">{level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/8">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1 }}
                        className="h-full rounded-full bg-[linear-gradient(90deg,var(--accent),var(--accent-2))]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

export function ProjectsSection() {
  return (
    <SectionShell id="projects" eyebrow="Featured Projects" title="Enterprise-grade project concepts aligned with backend growth.">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            {...reveal}
            transition={{ duration: 0.65, delay: index * 0.08, ease: "easeOut" }}
            whileHover={{ y: -8 }}
            className="group premium-border rounded-[8px]"
          >
            <Card className="relative h-full overflow-hidden p-6">
              <div className="absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle,rgba(122,167,255,0.2),transparent_68%)] opacity-70 transition group-hover:scale-125" />
              <project.icon className="relative h-9 w-9 text-[var(--accent)]" />
              <h3 className="relative mt-6 font-display text-2xl font-semibold">{project.title}</h3>
              <p className="relative mt-4 leading-8 text-[var(--muted)]">{project.description}</p>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full border border-[var(--border)] bg-white/7 px-3 py-1 text-xs text-[var(--muted)]">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="relative mt-8 flex flex-wrap gap-3">
                <Button asChild variant="ghost" size="sm">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <GitBranch className="h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </div>
            </Card>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}

export function AchievementsSection() {
  return (
    <SectionShell id="achievements" eyebrow="Leadership" title="Leadership, mentoring, and community execution.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {achievements.map((item, index) => (
          <motion.div
            key={item.title}
            {...reveal}
            transition={{ duration: 0.6, delay: index * 0.06, ease: "easeOut" }}
            whileHover={{ y: -6 }}
          >
            <Card className="h-full p-6">
              <item.icon className="h-8 w-8 text-[var(--accent-3)]" />
              <h3 className="mt-5 font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-[var(--muted)]">{item.body}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("Share your opportunity or collaboration note. It will be sent directly to Manisha.");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("Sending your message...");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setStatus("error");
      setMessage("Please fill in every field before sending.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "Unable to send message right now.");
      }

      event.currentTarget.reset();
      setStatus("success");
      setMessage("Message sent successfully. Thank you for reaching out.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send message right now.");
    }
  }

  return (
    <SectionShell id="contact" eyebrow="Contact" title="Ready for enterprise automation, backend systems, and product engineering conversations.">
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div {...reveal} className="grid gap-3">
          {socials.slice(0, 4).map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              className="glass-panel flex items-center justify-between rounded-[8px] p-5 transition hover:-translate-y-1 hover:border-[var(--accent)]"
            >
              <span className="flex items-center gap-3">
                <social.icon className="h-5 w-5 text-[var(--accent)]" />
                {social.label}
              </span>
              <ArrowUpRight className="h-4 w-4 text-[var(--muted)]" />
            </a>
          ))}
        </motion.div>

        <motion.form
          {...reveal}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="premium-border rounded-[8px]"
          onSubmit={handleSubmit}
        >
          <Card className="p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input aria-label="Name" placeholder="Name" name="name" autoComplete="name" required />
              <Input aria-label="Email" placeholder="Email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="mt-4">
              <Input aria-label="Subject" placeholder="Subject" name="subject" required />
            </div>
            <div className="mt-4">
              <Textarea aria-label="Message" placeholder="Message" name="message" required />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="flex items-center gap-2 text-sm text-[var(--muted)]" aria-live="polite">
                {status === "error" ? (
                  <AlertCircle className="h-4 w-4 text-[var(--danger)]" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
                )}
                {message}
              </p>
              <Button type="submit" disabled={status === "loading"}>
                {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {status === "loading" ? "Sending..." : "Send Message"}
              </Button>
            </div>
          </Card>
        </motion.form>
      </div>
    </SectionShell>
  );
}
