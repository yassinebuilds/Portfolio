"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/* ---------- Data ---------- */

const PROFILE = {
  name: "Yassine Fatimi",
  role: "Software Engineer",
  location: "Boston, MA",
  email: "yfatimi7@gmail.com",
  linkedin: "https://linkedin.com/in/yassinefatimi/",
  github: "https://github.com/yassinebuilds",
};

const HIGHLIGHTS = [
  { k: "Building", v: "FairSign (AI)" },
  { k: "Focus", v: "AI · SWE · Startups" },
  { k: "Based in", v: "Boston, MA" },
];

const SKILLS = {
  Languages: ["Java", "C/C++", "Python", "JavaScript", "TypeScript", "SQL", "Assembly"],
  "Tools & Infra": ["Linux", "Docker", "Kubernetes", "Git", "PostgreSQL", "MySQL", "Grafana", "Prometheus"],
  Frameworks: ["React", "Next.js", "Node.js", "SQLAlchemy", "Pandas", "NumPy"],
  "AI & ML": ["LLM Agents", "Prompt Engineering", "RAG", "OpenAI / Gemini APIs", "Pandas", "NumPy", "Matplotlib"],
  Practices: ["Scrum / Agile", "OOP", "OS Internals", "Distributed Systems", "Data Mining"],
};

type Project = {
  name: string;
  tag: string;
  blurb: string;
  bullets: string[];
  stack: string[];
  link?: string;
};

const PROJECTS: Project[] = [
  {
    name: "FairSign",
    tag: "Startup · Currently building",
    blurb:
      "AI-powered contract analysis. Upload a contract, get every risky clause flagged with severity scores, plain-English explanations, and negotiation suggestions.",
    bullets: [
      "AI agent extracts clauses across 10 categories (IP, liability, auto-renewal, non-compete, etc.) with structured JSON output",
      "Next.js + Supabase auth/DB + Stripe subscriptions (Free / Pro / Team) with usage-tier enforcement",
      "PDF parsing pipeline + token-budgeted prompts to keep per-analysis cost predictable",
      "Follow-up Q&A chat grounded in the original analysis so users can dig into specific clauses",
    ],
    stack: ["Next.js", "TypeScript", "AI Agents", "Supabase", "Stripe", "Vercel"],
  },
  {
    name: "Wayback",
    tag: "Hackathon · AI Agents",
    blurb:
      "A Wayfair refund-eligibility agent built at a hackathon. A tool-calling chat agent that reasons over refund policy and customer context to make a decision.",
    bullets: [
      "Agent mode runs up to 30 tool-calling steps to work through multi-step refund workflows",
      "Built on the Vercel AI SDK with Subconscious (TIM-Qwen3) as the LLM, plus MCP integrations",
      "Multimodal prompts let users attach product photos or screenshots for context-aware decisions",
      "Deployed on Cloudflare Workers with a Next.js + React chat UI",
    ],
    stack: ["Next.js", "TypeScript", "Vercel AI SDK", "MCP", "Cloudflare Workers"],
    link: "https://github.com/yassinebuilds/wayback",
  },
  {
    name: "NTMS: Network Traffic Monitoring System",
    tag: "Capstone · Sponsored by U.S. Naval Undersea Warfare Center",
    blurb:
      "Network traffic monitoring for containerized environments. Led a 5-person team as Scrum Master.",
    bullets: [
      "React + TypeScript dashboard for real-time Kubernetes cluster activity & admin controls",
      "“Restart pod” feature lets operators recover abnormal pods directly from the UI",
      "Grafana dashboards over Prometheus metrics for pod / control-plane visibility",
      "PostgreSQL + SQLAlchemy store metrics so the system learns normal vs. abnormal traffic",
    ],
    stack: ["React", "TypeScript", "Kubernetes", "Prometheus", "Grafana", "PostgreSQL"],
  },
  {
    name: "UFC Data Analytics",
    tag: "Personal · Data Science",
    blurb:
      "Cleaned and merged 5,200 UFC fight records into a unified dataset, then mined it for patterns.",
    bullets: [
      "Extracted, cleaned, and merged multi-source open data into a structured dataset",
      "Calculated win rates, fight durations, and outcome distributions across 1,000+ fighters",
      "Communicated patterns in division dynamics and performance via Matplotlib visualizations",
    ],
    stack: ["Python", "Pandas", "NumPy", "Matplotlib"],
  },
  {
    name: "Google Personal Agent",
    tag: "Personal · AI Agents",
    blurb:
      "AI agent that reads and replies to Gmail based on trigger phrases: secure, deduped, and filtered.",
    bullets: [
      "Gmail API + Python for real-time email processing and response",
      "OAuth2 + RESTful calls for secure interaction with Google services",
      "Safeguards filter irrelevant emails and prevent duplicate replies",
    ],
    stack: ["Python", "Gmail API", "OAuth2", "REST"],
  },
];

type Job = {
  role: string;
  org: string;
  where: string;
  when: string;
  bullets: string[];
};

const EXPERIENCE: Job[] = [
  {
    role: "Resident Assistant",
    org: "University of Massachusetts Dartmouth",
    where: "North Dartmouth, MA",
    when: "Aug 2023 – Present",
    bullets: [
      "Oversee a residence hall with 500+ residents while upholding health and safety policy",
      "Organize programs around identity, independence, community service, and academics",
      "Resolve resident conflicts via mediation and de-escalation, maintaining a safe environment",
    ],
  },
  {
    role: "Software Developer",
    org: "Social Surge",
    where: "Boston, MA",
    when: "Aug 2018 – Aug 2019",
    bullets: [
      "Built automated prospecting software that grew daily influencer outreach by 200%",
      "Cut repetitive task time by 50%+ through automation",
      "Streamlined the prospecting pipeline with advanced filtering for high-quality leads",
    ],
  },
];

const COURSEWORK = [
  "Computer Organization & Design",
  "Software Spec & Design",
  "Object Oriented Programming",
  "Algorithms & Data Structures",
  "Software Architecture & Design",
  "Design of Operating Systems",
  "Database Systems",
  "Parallel & Distributed Software Systems",
  "Data Mining & Knowledge Discovery",
  "Data Analysis & Visualization",
  "Artificial Intelligence",
  "Generative & Agentic AI",
];

const LEADERSHIP = [
  { role: "Vice-President", org: "Muslim Student Association", when: "Jan 2025 – Present" },
  { role: "Secretary", org: "Arab Student Union", when: "Jan 2024 – Present" },
  { role: "Member", org: "National Society of Black Engineers", when: "Sep 2024 – Present" },
  { role: "Member", org: "Big Data Club", when: "Sep 2024 – Present" },
  { role: "Member", org: "UMass Dartmouth Brazilian Jiu Jitsu", when: "Sep 2024 – Present" },
];

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/* ---------- Hooks ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- Icons ---------- */

const Icon = {
  github: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={p.className} aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.27-1.69-1.27-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56 4.56-1.52 7.85-5.83 7.85-10.91C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  ),
  linkedin: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={p.className} aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.21 24 24 23.23 24 22.28V1.72C24 .77 23.21 0 22.22 0Z" />
    </svg>
  ),
  mail: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  arrow: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden>
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  ),
  sun: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  ),
  moon: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
    </svg>
  ),
  pin: (p: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden>
      <path d="M12 22s7-7.58 7-13a7 7 0 0 0-14 0c0 5.42 7 13 7 13Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
};

/* ---------- Components ---------- */

function SectionHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-8">
      <div className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--green)]">
        {kicker}
      </div>
      <h2 className="mt-1 text-2xl md:text-3xl font-semibold tracking-tight text-[var(--fg)]">
        {title}
      </h2>
    </div>
  );
}

function Section({
  id,
  kicker,
  title,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="reveal max-w-5xl mx-auto px-5 md:px-8 py-16 md:py-24 scroll-mt-20"
    >
      <SectionHeader kicker={kicker} title={title} />
      {children}
    </section>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 hero-glow" />
      <div className="max-w-5xl mx-auto px-5 md:px-8 pt-16 md:pt-24 pb-12 md:pb-16">
        <div className="flex flex-col-reverse md:flex-row md:items-center gap-10 md:gap-14">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--green-dim)]/40 bg-[var(--green-dim)]/10 px-3 py-1 text-xs font-medium text-[var(--green)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-[var(--green)] opacity-60 animate-ping" />
                <span className="relative rounded-full h-2 w-2 bg-[var(--green)]" />
              </span>
              Open to AI / SWE roles · startups welcome
            </div>

            <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] text-[var(--fg)]">
              {PROFILE.name}
            </h1>
            <p className="mt-3 text-lg md:text-xl text-[var(--fg-dim)]">
              Software engineer building <span className="text-[var(--fg)]">AI-powered systems</span>{" "}
              and the reliable infrastructure underneath them. Currently shipping{" "}
              <a href="#projects" className="text-[var(--green)] hover:underline">FairSign</a>,
              an AI contract-review tool.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-[var(--fg-dim)]">
              <Icon.pin className="w-4 h-4" />
              <span>{PROFILE.location}</span>
              <span className="text-[var(--border)]">·</span>
              <span>B.S. Computer Science, UMass Dartmouth</span>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--green)] px-4 py-2.5 text-sm font-medium text-[var(--bg)] hover:bg-[var(--green-dim)] hover:text-white transition-colors"
              >
                <Icon.mail className="w-4 h-4" />
                Get in touch
                <Icon.arrow className="w-4 h-4" />
              </a>
              <SocialLink href={PROFILE.github} label="GitHub" icon={<Icon.github className="w-4 h-4" />} />
              <SocialLink href={PROFILE.linkedin} label="LinkedIn" icon={<Icon.linkedin className="w-4 h-4" />} />
            </div>
          </div>

          <div className="shrink-0 relative">
            <div className="absolute -inset-3 rounded-full bg-[var(--green)]/15 blur-2xl" aria-hidden />
            <div className="relative h-36 w-36 md:h-44 md:w-44 rounded-full border border-[var(--border)] bg-[var(--bg-elev)] overflow-hidden ring-1 ring-[var(--green-dim)]/30">
              <Image
                src="/avatar.png"
                alt={`${PROFILE.name} avatar`}
                width={352}
                height={352}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.k}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-elev)]/60 p-4"
            >
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--fg-dim)]">
                {h.k}
              </div>
              <div className="mt-1 text-sm font-medium text-[var(--fg)]">
                {h.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-elev)]/70 px-3.5 py-2.5 text-sm text-[var(--fg)] hover:border-[var(--green-dim)] hover:text-[var(--green)] transition-colors"
    >
      {icon}
      {label}
    </a>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current = (document.documentElement.getAttribute("data-theme") as "light" | "dark") || "dark";
    setTheme(current);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="inline-flex items-center justify-center h-9 w-9 rounded-md border border-[var(--border)] bg-[var(--bg-elev)]/70 text-[var(--fg-dim)] hover:text-[var(--fg)] hover:border-[var(--green-dim)] transition-colors cursor-pointer"
    >
      {mounted && theme === "dark" ? (
        <Icon.sun className="w-4 h-4" />
      ) : (
        <Icon.moon className="w-4 h-4" />
      )}
    </button>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[color:rgba(10,14,13,0.7)] border-b border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-medium tracking-tight text-[var(--fg)]">
          <span className="font-mono text-[var(--green)]">›</span>
          yassine
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm text-[var(--fg-dim)]">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="hover:text-[var(--fg)] transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={`mailto:${PROFILE.email}`}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[var(--green-dim)]/50 bg-[var(--green-dim)]/10 px-3 py-1.5 text-xs font-medium text-[var(--green)] hover:bg-[var(--green-dim)]/20 transition-colors"
          >
            <Icon.mail className="w-3.5 h-3.5" /> Contact
          </a>
        </div>
      </div>
    </header>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/60 hover:border-[var(--green-dim)]/60 hover:bg-[var(--bg-elev)] transition-colors p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg md:text-xl font-semibold text-[var(--fg)]">
            {p.name}
          </h3>
          <p className="mt-1 text-xs font-mono text-[var(--amber)]">{p.tag}</p>
        </div>
        {p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-mono text-[var(--fg-dim)] hover:text-[var(--green)] transition-colors"
            aria-label={`${p.name} on GitHub`}
          >
            <Icon.github className="w-4 h-4" />
            <span>source</span>
          </a>
        )}
      </div>
      <p className="mt-4 text-[15px] text-[var(--fg)]/90 leading-relaxed">
        {p.blurb}
      </p>
      <ul className="mt-4 space-y-1.5 text-[14.5px] text-[var(--fg)]/85 leading-relaxed">
        {p.bullets.map((b) => (
          <li key={b} className="flex gap-3">
            <span className="text-[var(--green)] shrink-0 mt-1">›</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span
            key={s}
            className="font-mono text-[11.5px] px-2 py-0.5 rounded-md border border-[var(--border)] bg-[var(--bg)]/60 text-[var(--fg-dim)]"
          >
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

function ExperienceItem({ j, last }: { j: Job; last: boolean }) {
  return (
    <li className="relative pl-8">
      <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[var(--green)] ring-4 ring-[var(--bg)]" />
      {!last && (
        <span className="absolute left-[5px] top-5 bottom-[-2.5rem] w-px bg-[var(--border)]" />
      )}
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-lg font-semibold text-[var(--fg)]">{j.role}</h3>
        <span className="text-[var(--fg-dim)]">·</span>
        <span className="text-[var(--amber)]">{j.org}</span>
      </div>
      <div className="mt-1 font-mono text-xs text-[var(--fg-dim)]">
        {j.when} · {j.where}
      </div>
      <ul className="mt-3 space-y-1.5 text-[14.5px] text-[var(--fg)]/90 leading-relaxed">
        {j.bullets.map((b) => (
          <li key={b} className="flex gap-3">
            <span className="text-[var(--green)] shrink-0 mt-1">›</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </li>
  );
}

/* ---------- Page ---------- */

export default function Home() {
  useReveal();

  return (
    <div id="top" className="min-h-screen pb-24">
      <Header />
      <Hero />

      <Section id="about" kicker="01 / about" title="A quick intro">
        <div className="space-y-4 text-[16px] md:text-[17px] leading-relaxed text-[var(--fg)]/90 max-w-3xl">
          <p>
            I&apos;m a CS grad from{" "}
            <span className="text-[var(--amber)]">UMass Dartmouth</span>{" "}
            working at the intersection of{" "}
            <span className="text-[var(--amber)]">AI</span> and{" "}
            <span className="text-[var(--amber)]">software engineering</span>,
            building agents and ML-driven systems, and the distributed
            infrastructure that has to keep them correct under load.
          </p>
          <p>
            Most recently I led a
            5-person capstone building a Kubernetes traffic monitor for the{" "}
            <span className="text-[var(--amber)]">U.S. Naval Undersea Warfare Center</span>.
            On the side I&apos;m building{" "}
            <span className="text-[var(--amber)]">FairSign</span>, an AI
            contract-review tool that flags risky clauses, explains them in
            plain English, and suggests what to negotiate. I&apos;m looking
            for roles in AI / SWE, big company or early-stage
            startup, as long as the bar is high and the problems are real.
          </p>
        </div>
      </Section>

      <Section id="experience" kicker="02 / experience" title="Where I’ve worked">
        <ol className="space-y-10">
          {EXPERIENCE.map((j, i) => (
            <ExperienceItem key={j.org} j={j} last={i === EXPERIENCE.length - 1} />
          ))}
        </ol>
      </Section>

      <Section id="projects" kicker="03 / projects" title="Things I’ve built">
        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </div>
      </Section>

      <Section id="skills" kicker="04 / stack" title="Tools I reach for">
        <div className="grid sm:grid-cols-2 gap-6">
          {Object.entries(SKILLS).map(([group, items]) => (
            <div
              key={group}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/60 p-5"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--green)] mb-3">
                {group}
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {items.map((s) => (
                  <li
                    key={s}
                    className="text-[13px] px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg)]/60 text-[var(--fg)]/90"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="education" kicker="05 / education" title="Degree & coursework">
        <div className="grid md:grid-cols-[1fr_1.2fr] gap-8">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elev)]/60 p-6">
            <div className="text-lg font-semibold text-[var(--fg)]">
              B.S. Computer Science
            </div>
            <div className="mt-1 text-[var(--amber)]">
              University of Massachusetts Dartmouth
            </div>
            <div className="mt-1 text-sm text-[var(--fg-dim)]">
              North Dartmouth, MA
            </div>

            <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--green)] mb-3">
              Leadership
            </div>
            <ul className="space-y-1.5 text-sm">
              {LEADERSHIP.map((l) => (
                <li key={l.org} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[var(--amber)]">{l.role}</span>
                  <span className="text-[var(--fg)]/85">· {l.org}</span>
                  <span className="text-[var(--fg-dim)] text-xs">({l.when})</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--green)] mb-3">
              Relevant Coursework
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {COURSEWORK.map((c) => (
                <li
                  key={c}
                  className="text-[13.5px] px-3 py-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-elev)]/40 text-[var(--fg)]/90"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="contact" kicker="06 / contact" title="Let’s talk">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elev)]/60 p-8 md:p-10">
          <p className="text-[16px] md:text-[17px] text-[var(--fg)]/90 max-w-2xl leading-relaxed">
            Email or LinkedIn is the fastest way to reach me. I usually reply
            within 24 hours. Happy to chat about AI / SWE roles, startup
            opportunities, FairSign, or anything in agents and distributed
            systems.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={`mailto:${PROFILE.email}?subject=Hi%20Yassine`}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--green)] px-4 py-2.5 text-sm font-medium text-[var(--bg)] hover:bg-[var(--green-dim)] hover:text-white transition-colors"
            >
              <Icon.mail className="w-4 h-4" />
              {PROFILE.email}
            </a>
            <SocialLink href={PROFILE.linkedin} label="LinkedIn" icon={<Icon.linkedin className="w-4 h-4" />} />
            <SocialLink href={PROFILE.github} label="GitHub" icon={<Icon.github className="w-4 h-4" />} />
          </div>
        </div>
      </Section>

      <footer className="max-w-5xl mx-auto px-5 md:px-8 mt-10">
        <div className="border-t border-[var(--border)] pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--fg-dim)]">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        </div>
      </footer>
    </div>
  );
}
