// Training catalogue for /training/. "from" prices show when site.showPrices is true (src/data/site.ts).
// Each "from" is the lowest variant of the item. All amounts exclude VAT. Currency codes only, never symbols.
// Status says honestly how far each course is: only "Ready to run" courses have their materials and labs written.

import { formatPrice, type Price } from "./packages";
import { site } from "./site";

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
      "Live online sessions of half a day or a day, open to anyone and priced per seat. Dates go out on the newsletter.",
  },
  {
    id: "team",
    title: "Team training",
    intro:
      "Courses of one to seven days for one organisation, on site or online, for up to 15 people. The examples use your sector and your tools.",
  },
  {
    id: "bootcamp",
    title: "Bootcamps",
    intro:
      "Longer programmes for people changing role or for a new team, worked in small groups with a capstone at the end.",
  },
];

export const training: TrainingItem[] = [
  // Public workshops, per seat
  {
    id: "ws-private-ai",
    kind: "workshop",
    title: "Private AI on your own computer",
    editions: ["Half day, online"],
    audience: "For anyone who wants AI on their own documents without uploading them.",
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
    title: "Coding with AI agents",
    editions: ["Half day, online"],
    audience: "For developers who use Claude Code, Cursor or similar agents.",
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
    title: "Office automation with n8n",
    editions: ["Half day, online"],
    audience: "For small firms and freelancers who repeat the same steps every week.",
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
    title: "Spark on Kubernetes for data teams",
    editions: ["Half day, online"],
    audience: "For data engineers and platform teams.",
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
    editions: ["1 day, online"],
    audience: "For IT and security staff who may be first on scene, and their managers.",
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
    title: "Grounded AI for project managers",
    editions: ["1 day, no installs", "2 days", "3 days"],
    audience: "For project and PMO professionals. No programming needed.",
    outcomes: [
      "A project folder under version control with a tested prompt library",
      "A status-report skill and a one-page AI use policy for your project",
      "A private chatbot over your project documents, with citations you can check",
    ],
    delivery: "On site or live online. Every exercise is done by hand first, then with AI.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Ready to run",
    note: "The two-day accelerator ran its first cohort in November 2026.",
  },
  {
    id: "team-evidence-first",
    kind: "team",
    title: "Incident response on Linux",
    editions: ["1, 2, 3, 5 or 7 days"],
    audience: "For incident handlers, system administrators and SOC analysts.",
    outcomes: [
      "One fictional intrusion followed from alert to report, on open-source tools",
      "Evidence collected and kept so that it holds up (ISO/IEC 27037)",
      "Memory, disk, logs and network traces merged into one timeline (3 days and up)",
    ],
    delivery: "On site or live online, at least 70% hands-on. Synthetic evidence only, no client data.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Designed, labs in build",
    note: "Rebuilt from the five-day incident response programme designed by my late mentor Rahim Ali.",
  },
  {
    id: "team-forensics",
    kind: "team",
    title: "Digital forensics with open-source tools",
    editions: ["3 days", "5 days, with a mock cross-examination"],
    audience: "For investigators, analysts and IT staff. Up to 16 people.",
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
    title: "Linux for administrators",
    editions: ["3 days", "5 days"],
    audience: "For Windows administrators, junior engineers and analysts.",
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
    editions: ["1 day", "2 days"],
    audience: "For IT teams that want language models in-house.",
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
    editions: ["2 days"],
    audience: "For IT administrators moving off licensed SaaS.",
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
    editions: ["1 day", "2 days"],
    audience: "For developers and architects building agents and chatbots.",
    outcomes: [
      "A threat model (STRIDE) of one agent pipeline, done in class",
      "Prompt injection, tool misuse and data leakage seen in a safe lab",
      "A control list for agent identity, policy gates and logging",
    ],
    delivery: "On site or live online. Defensive design only. Red-teaming is out of scope.",
    from: { eur: 1500, unit: "for the group (1 day)", unitEs: "para el grupo (1 día)" },
    status: "Ready to plan",
  },
  {
    id: "team-iso-supplier",
    kind: "team",
    title: "ISO 27001 and supplier risk",
    editions: ["1 day", "2 days"],
    audience: "For security, compliance and procurement staff.",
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
    title: "AI governance and audit",
    editions: ["1 day"],
    audience: "For risk, compliance and product teams that use AI in the EU.",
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
    title: "Coding with AI agents for teams",
    editions: ["1 day", "2 days"],
    audience: "For software teams rolling out coding agents.",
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
    editions: ["2 days"],
    audience: "For data engineers and platform teams.",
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
    title: "AI for project managers bootcamp",
    editions: ["6 weeks, 15 live sessions (45 hours)"],
    audience: "For working project, programme and PMO professionals.",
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
    title: "Incident response bootcamp",
    editions: ["1 month, 20 training days (140 hours)"],
    audience: "For career changers into incident response and new CSIRT teams. Up to 16 people.",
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

export function trainingPrice(t: TrainingItem) {
  if (site.showPrices && t.from) return `${formatPrice(t.from)}, excl. VAT`;
  return t.kind === "workshop" ? "Per seat" : "Priced in a written proposal";
}
