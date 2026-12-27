// Training catalogue for /training/. "from" prices show when site.showPrices is true (src/data/site.ts).
// Each "from" is the lowest variant of the item. All amounts exclude VAT. Currency codes only, never symbols.
// Status says honestly how far each course is: only "Ready to run" courses have their materials and labs written.

import type { Price } from "./packages";

export type TrainingKind = "workshop" | "team" | "bootcamp";

export type Status = "Ready to run" | "Ready to plan" | "Designed, labs in build";

export type TrainingItem = {
  id: string;
  kind: TrainingKind;
  title: string;
  // Lengths of the editions on offer, shortest first.
  editions: string[];
  audience: string;
  // What participants can do or take home afterwards. Kept to what the labs actually cover.
  outcomes: string[];
  delivery: string;
  from: Price | null;
  status: Status;
  note?: string;
};

export const kinds: { id: TrainingKind; title: string; intro: string }[] = [
  {
    id: "workshop",
    title: "Public workshops",
    intro:
      "Live online sessions of half a day or a day, open to anyone, priced per seat. A workshop runs once eight seats are booked; dates go out on the newsletter first.",
  },
  {
    id: "team",
    title: "Team training",
    intro:
      "In-house courses of one to seven days for one organisation, on site or online, priced for the group (up to 15 people unless the course says otherwise). Examples and exercises use your sector and your tools.",
  },
  {
    id: "bootcamp",
    title: "Bootcamps",
    intro:
      "Longer programmes for people changing role or for a new team. Work is done in small teams, with a capstone at the end.",
  },
];

export const training: TrainingItem[] = [
  // Public workshops, per seat
  {
    id: "ws-private-ai",
    kind: "workshop",
    title: "Private AI on your own computer",
    editions: ["Half day, online"],
    audience: "Anyone who wants to ask an AI about their own documents without uploading them to a public service.",
    outcomes: [
      "A local model running on your laptop with Ollama",
      "A small document chatbot that cites the page each answer came from",
      "A clear idea of what your hardware can and cannot run",
    ],
    delivery: "Live online. A laptop with 16 GB of memory is enough for the labs.",
    from: { eur: 270, unit: "per seat", unitEs: "por plaza" },
    status: "Ready to plan",
  },
  {
    id: "ws-coding-agents",
    kind: "workshop",
    title: "Coding with AI agents without losing your judgement",
    editions: ["Half day, online"],
    audience: "Developers and students who use Claude Code, Cursor or a similar agent and want to stay in charge of what gets built.",
    outcomes: [
      "A rule file and review routine you can reuse in your own repository",
      "A habit of reading the agent's plan and diff before you accept it",
      "A short security checklist for code an agent wrote",
    ],
    delivery: "Live online, from the method of my forthcoming book Coder with Vibes, Not a Vibe Coder.",
    from: { eur: 270, unit: "per seat", unitEs: "por plaza" },
    status: "Ready to plan",
  },
  {
    id: "ws-n8n",
    kind: "workshop",
    title: "Automate office work with n8n on your own server",
    editions: ["Half day, online"],
    audience: "Small business owners, office managers and freelancers who repeat the same steps across email, sheets and forms.",
    outcomes: [
      "Two working workflows, built during the session",
      "A self-hosted n8n instance you control, with its credentials kept out of the workflows",
      "A way to decide which tasks are worth automating and which are not",
    ],
    delivery: "Live online.",
    from: { eur: 270, unit: "per seat", unitEs: "por plaza" },
    status: "Ready to plan",
  },
  {
    id: "ws-spark-k8s",
    kind: "workshop",
    title: "DevOps for data: Spark on Kubernetes",
    editions: ["Half day, online"],
    audience: "Data engineers and platform teams whose Spark jobs still run outside their delivery pipeline.",
    outcomes: [
      "A Spark job packaged as a container and run on a local Kubernetes cluster",
      "A pipeline that checks code and dependencies before a job ships",
      "A checklist for running Spark jobs in production",
    ],
    delivery: "Live online, from my CD Foundation workshop material and its open repository.",
    from: { eur: 270, unit: "per seat", unitEs: "por plaza" },
    status: "Ready to plan",
  },
  {
    id: "ws-first-24h",
    kind: "workshop",
    title: "The first 24 hours of an incident",
    editions: ["One day, online"],
    audience: "IT, operations and security staff who may be first on scene, and the managers they report to.",
    outcomes: [
      "A severity matrix and a custody form ready for your own team",
      "A first-hour command card for Linux systems",
      "A table of the reporting deadlines that apply where you work (GDPR, NIS2, DORA and others)",
    ],
    delivery: "Live online, or on site as part of team training.",
    from: { eur: 450, unit: "per seat", unitEs: "por plaza" },
    status: "Designed, labs in build",
  },

  // Team training, per group
  {
    id: "team-ai-pm",
    kind: "team",
    title: "Grounded AI for Project Managers",
    editions: ["Executive day (1 day, no installs)", "Two-day accelerator", "Three-day practitioner"],
    audience: "Project, programme and PMO professionals. No programming needed.",
    outcomes: [
      "A project folder under version control with a tested prompt library",
      "A status-report skill and a one-page AI use policy for your project",
      "A private chatbot over your project documents, with citations you can check",
      "A plan for automating one of your own recurring tasks",
    ],
    delivery: "On site or live online. Every exercise is done by hand first, then with AI.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Ready to run",
    note: "The two-day accelerator ran its first cohort in November 2026.",
  },
  {
    id: "team-evidence-first",
    kind: "team",
    title: "Evidence First: incident response on Linux",
    editions: ["The First 24 Hours (1 day)", "Incident Handler Essentials (2 days)", "Linux DFIR Practitioner (3 days)", "Incident Response in Depth (5 days)", "The DFIR Intensive (7 days)"],
    audience: "Incident handlers, system administrators, SOC analysts and new response teams.",
    outcomes: [
      "One fictional intrusion followed from alert to report, on open-source tools",
      "Evidence collected and kept so that it holds up (ISO/IEC 27037)",
      "Memory, disk, logs and network traces merged into one timeline (3 days and up)",
      "A tested view of where an AI agent helps an investigation and where it can be misled",
    ],
    delivery: "On site or live online, at least 70% hands-on. Synthetic evidence only, no client data.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Designed, labs in build",
    note: "Rebuilt from the five-day incident response programme designed by my late mentor Rahim Ali.",
  },
  {
    id: "team-forensics",
    kind: "team",
    title: "Digital forensics on a Linux bench",
    editions: ["Digital Forensics Examiner (3 days)", "Digital Forensics in Depth (5 days, with a mock cross-examination)"],
    audience: "Investigators, analysts and IT staff who examine devices for internal, civil or criminal cases. Up to 16 people.",
    outcomes: [
      "A complete examination done with open-source tools, from imaging to report",
      "Tools tested before they are trusted, and their limits written down",
      "A report and working papers that another examiner can follow",
    ],
    delivery: "On site on isolated laptops, or live online. A law module for your jurisdiction (EU and Spain, UK, US, UAE, Saudi Arabia or Pakistan).",
    from: { eur: 4500, unit: "for the group (3 days)", unitEs: "para el grupo (3 días)" },
    status: "Designed, labs in build",
  },
  {
    id: "team-linux",
    kind: "team",
    title: "Linux from the first command to your own server",
    editions: ["Three days", "Five days, with an incident response thread"],
    audience: "Windows administrators, junior engineers and analysts who need to work on Linux servers.",
    outcomes: [
      "Users, permissions, packages, services, logs and networking on Ubuntu",
      "A small server set up and locked down by each participant",
      "Shell scripts and scheduled jobs that you understand line by line",
    ],
    delivery: "On site or live online, on a course virtual machine.",
    from: { eur: 4500, unit: "for the group (3 days)", unitEs: "para el grupo (3 días)" },
    status: "Ready to plan",
    note: "In the order Rahim Ali taught it. The free recorded version is the Learn Linux with Rahim Ali course.",
  },
  {
    id: "team-private-ai",
    kind: "team",
    title: "Private AI on your own servers",
    editions: ["One day", "Two days"],
    audience: "IT teams that want language models and document search in-house.",
    outcomes: [
      "A model chosen for your hardware and served with Ollama or vLLM",
      "Search over your documents with cited answers and access per team",
      "A small evaluation set that scores the answers, so you can compare models",
    ],
    delivery: "On site on your hardware, or live online.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Ready to plan",
  },
  {
    id: "team-own-stack",
    kind: "team",
    title: "Run your company on open source",
    editions: ["Two days for IT administrators"],
    audience: "IT administrators of firms moving files, office, chat, identity or passwords off licensed SaaS.",
    outcomes: [
      "A lab stack with single sign-on, files and office, chat and a password manager",
      "Backups with a restore that has actually been tested",
      "Security monitoring with Wazuh, and an admin runbook to keep",
    ],
    delivery: "On site or live online. The method comes from my book Open for Business (Taylor & Francis).",
    from: { eur: 3000, unit: "for the group (2 days)", unitEs: "para el grupo (2 días)" },
    status: "Ready to plan",
  },
  {
    id: "team-agent-security",
    kind: "team",
    title: "Security for AI agents and LLM apps",
    editions: ["One day", "Two days"],
    audience: "Developers and architects building agents, chatbots or retrieval systems that touch real data or real tools.",
    outcomes: [
      "A threat model (STRIDE) of one agent pipeline, done in class",
      "Prompt injection, tool misuse and data leakage seen in a safe lab",
      "A control list for agent identity, policy gates and logging",
    ],
    delivery: "On site or live online. Defensive design only, not red-teaming.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Ready to plan",
  },
  {
    id: "team-iso-supplier",
    kind: "team",
    title: "ISO 27001 and supplier risk in practice",
    editions: ["One day", "Two days"],
    audience: "Security, compliance and procurement staff building or running an ISMS.",
    outcomes: [
      "A risk assessment and a Statement of Applicability drafted on a sample firm",
      "An internal audit walked through clause by clause",
      "A supplier tiering and questionnaire, AI vendors included",
    ],
    delivery: "On site or live online. Not an accredited Lead Auditor or Lead Implementer course.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Ready to plan",
    note: "Supplier risk follows my forthcoming book Third-Party Risk Assessment with AI (Routledge).",
  },
  {
    id: "team-ai-governance",
    kind: "team",
    title: "AI governance and audit for your own systems",
    editions: ["One day"],
    audience: "Risk, compliance and product teams in firms that use or sell AI in the EU.",
    outcomes: [
      "An inventory of your AI systems with a first EU AI Act risk view",
      "A map of your controls to NIST AI RMF and ISO/IEC 42001",
      "A simple review process for new AI features",
    ],
    delivery: "On site or live online. For a recorded course on auditing algorithms, see my course on CodeRed.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Ready to plan",
  },
  {
    id: "team-coding-agents",
    kind: "team",
    title: "Coding with AI agents, team edition",
    editions: ["One day", "Two days"],
    audience: "Software teams rolling out Claude Code, Cursor or Codex.",
    outcomes: [
      "Shared rule and skill files for your repositories",
      "Review gates that keep a human decision on every merge",
      "A small internal task set to compare agents on your own code",
    ],
    delivery: "On site or live online.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Ready to plan",
  },
  {
    id: "team-dataops",
    kind: "team",
    title: "Open-source DataOps",
    editions: ["Two days"],
    audience: "Data engineers and platform teams.",
    outcomes: [
      "A pipeline in Dagster with data checks, lineage and alerts",
      "Spark jobs delivered through the same pipeline on Kubernetes",
      "A map of the open-source DataOps tools and how to choose among them",
    ],
    delivery: "On site or live online.",
    from: { eur: 3000, unit: "for the group (2 days)", unitEs: "para el grupo (2 días)" },
    status: "Ready to plan",
  },

  // Bootcamps
  {
    id: "boot-ai-pm",
    kind: "bootcamp",
    title: "Grounded AI for Project Managers: the six-week bootcamp",
    editions: ["Six weeks, 15 live sessions of 3 hours (45 hours)"],
    audience: "Working project, programme and PMO professionals, any sector.",
    outcomes: [
      "Minutes, decision logs, RAID logs and status reports produced with an agent and checked by you",
      "One real recurring task of yours automated and run live for two weeks",
      "A certificate of completion with the hours per PMI Talent Triangle area",
    ],
    delivery: "Live online. Two to three hours of practice a week between sessions.",
    from: { eur: 10800, unit: "for a private group", unitEs: "para un grupo privado" },
    status: "Ready to run",
  },
  {
    id: "boot-evidence-first",
    kind: "bootcamp",
    title: "Evidence First bootcamp",
    editions: ["One month, 20 training days (140 hours)"],
    audience: "Career changers into incident response, new CERT and CSIRT teams, corporate security academies. Up to 16 people in teams of four.",
    outcomes: [
      "The full Linux evidence chain practised every day on synthetic cases",
      "A two-day team capstone and a post-incident review",
      "A portfolio of case notes and reports from the month",
    ],
    delivery: "On site, or live online for distributed teams.",
    from: { eur: 24000, unit: "for the group", unitEs: "para el grupo" },
    status: "Designed, labs in build",
  },
];

export function trainingIn(kind: TrainingKind) {
  return training.filter((t) => t.kind === kind);
}
