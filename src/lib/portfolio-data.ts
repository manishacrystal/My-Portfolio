import {
  Accessibility,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Github,
  Linkedin,
  Mail,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
} from "lucide-react";

export const profile = {
  name: "Manisha Dungdung",
  role: "Associate Software Developer @ NICE",
  location: "Pune, India",
  tagline:
    "Building reliable automation systems, scalable software solutions, and modern engineering workflows.",
  email: "manisha.dungdung@example.com",
  github: "https://github.com/manisha-dungdung",
  linkedin: "https://www.linkedin.com/in/manisha-dungdung",
  resume: "/Manisha-Dungdung-Resume.pdf",
};

export const typingPhrases = [
  "Playwright automation specialist",
  "Enterprise quality engineer",
  "Accessibility and localization advocate",
  "Backend engineering in progress",
];

export const heroStats = [
  { value: 4, suffix: "+", label: "Core engineering domains" },
  { value: 30, suffix: "%", label: "Regression flow optimization focus" },
  { value: 100, suffix: "+", label: "Automation scenarios shaped" },
];

export const aboutStats = [
  { value: 6, suffix: "+", label: "Automation and dev workflows" },
  { value: 3, suffix: "x", label: "Cross-functional delivery loops" },
  { value: 24, suffix: "/7", label: "Production mindset" },
];

export const aboutHighlights = [
  {
    icon: TestTube2,
    title: "Automation Frameworks",
    body: "Designing Playwright-driven test architecture for enterprise widgets, regression confidence, and reliable release workflows.",
  },
  {
    icon: Accessibility,
    title: "Inclusive Quality",
    body: "Validating accessibility, localization, and UX behavior across product surfaces where detail directly affects customers.",
  },
  {
    icon: Network,
    title: "Backend Direction",
    body: "Growing toward scalable backend systems, API development, cloud-native engineering, and resilient service design.",
  },
];

export const experience = {
  company: "NICE",
  role: "Associate Software Developer",
  location: "Pune, India",
  period: "Current",
  summary:
    "Working across enterprise application quality, Playwright automation, accessibility validation, localization, CI workflows, and production support for widget-based software experiences.",
  metrics: [
    { value: 40, suffix: "+", label: "Critical regression journeys covered" },
    { value: 25, suffix: "%", label: "Flake reduction target mindset" },
    { value: 12, suffix: "+", label: "Enterprise workflows supported" },
  ],
  items: [
    "Built and maintained Playwright automation frameworks for widget-based enterprise applications.",
    "Improved automation stability through better selectors, resilient waits, retry strategy, fixtures, and CI-friendly execution.",
    "Supported regression optimization, accessibility testing, localization validation, and SOL migration workstreams.",
    "Integrated automation with CI workflows while collaborating across QA, development, UX, and product stakeholders.",
    "Handled Linux batch automation, troubleshooting, and production issue resolution with an ownership-focused engineering mindset.",
  ],
  badges: ["Playwright", "TypeScript", "CI Integration", "Accessibility", "Localization", "Linux", "Agile", "Production Support"],
};

export const drdo = {
  title: "DRDO Internship",
  subtitle: "Image Processing and Defense Research Workflows",
  body:
    "Contributed to research-oriented image processing workflows using Python, OpenCV, Linux batch processing, and feature extraction patterns for defense imagery collaboration.",
  metrics: [
    { value: 5, suffix: "+", label: "Research workflow areas" },
    { value: 3, suffix: "D", label: "Image feature thinking" },
  ],
  badges: ["Python", "OpenCV", "Linux", "Image Processing", "Feature Extraction", "Research Collaboration"],
};

export const skillCategories = [
  {
    title: "Automation & Testing",
    icon: TestTube2,
    skills: [
      ["Playwright", 96],
      ["Selenium", 78],
      ["Accessibility Testing", 88],
      ["Localization Testing", 86],
      ["CI/CD", 84],
    ],
  },
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      ["TypeScript", 88],
      ["JavaScript", 90],
      ["Python", 84],
      ["Java", 76],
      ["C++", 70],
      ["SQL", 78],
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      ["AWS", 76],
      ["Docker", 74],
      ["Jenkins", 78],
      ["GitHub Actions", 82],
      ["Linux", 86],
    ],
  },
  {
    title: "Backend & Web",
    icon: Database,
    skills: [
      ["Node.js", 78],
      ["API Development", 74],
      ["Angular", 72],
      ["React", 76],
      ["PostgreSQL", 70],
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Terminal,
    skills: [
      ["GitHub", 86],
      ["VS Code", 92],
      ["Git", 86],
      ["Agile Boards", 80],
    ],
  },
  {
    title: "Soft Skills",
    icon: Sparkles,
    skills: [
      ["Collaboration", 92],
      ["Mentoring", 86],
      ["Ownership", 90],
      ["Documentation", 82],
    ],
  },
];

export const projects = [
  {
    title: "Enterprise Automation Analytics Platform",
    description:
      "Built a scalable automation reporting dashboard integrating Playwright test analytics, flaky test detection, CI insights, and regression tracking.",
    tech: ["Next.js", "TypeScript", "Playwright", "PostgreSQL", "AWS"],
    icon: Workflow,
  },
  {
    title: "Cloud-Native API Monitoring System",
    description:
      "Developed a backend monitoring system for tracking API latency, failures, logs, and service health using cloud-native architecture.",
    tech: ["Node.js", "Express", "Docker", "AWS", "Grafana"],
    icon: Cloud,
  },
  {
    title: "AI-Powered Accessibility Validation Tool",
    description:
      "Created an intelligent accessibility auditing platform for detecting WCAG compliance issues and generating automated reports.",
    tech: ["Python", "OpenCV", "React", "Accessibility APIs"],
    icon: BrainCircuit,
  },
  {
    title: "Smart Incident Detection & Alert System",
    description:
      "Built a scalable event-driven incident monitoring system with real-time alerts, logging, retry handling, and notification pipelines.",
    tech: ["AWS", "Docker", "Node.js", "Kafka"],
    icon: ShieldCheck,
  },
];

export const achievements = [
  {
    title: "President - NSS Team",
    body: "Led community programs, coordinated volunteers, and built leadership habits grounded in service and execution.",
    icon: BadgeCheck,
  },
  {
    title: "Creative Head - IETE",
    body: "Shaped technical event communication, creative direction, and student engagement initiatives.",
    icon: Sparkles,
  },
  {
    title: "Automation Onboarding Support",
    body: "Helped peers understand automation flows, debugging patterns, and test ownership practices.",
    icon: GitBranch,
  },
  {
    title: "Tech Feast Achievement",
    body: "Recognized for technical participation, collaboration, and practical engineering problem solving.",
    icon: Rocket,
  },
];

export const socials = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  { label: "Pune, India", href: "#contact", icon: BriefcaseBusiness },
  { label: "Enterprise Automation", href: "#experience", icon: Cpu },
];
