// Service packages. "from" prices are shown when site.showPrices is true (src/data/site.ts).
// Each "from" is the lower end of the package, approved by Dan on 2026-12-27. The final price is agreed in writing.
// All amounts exclude VAT. Currency codes only, never symbols.

// unit and unitEs follow the amount, in English and in Spanish ("a day for the group", "al día para el grupo").
export type Price = { eur: number; usd?: number; unit?: string; unitEs?: string };

export type Package = {
  id: string;
  group: GroupId;
  title: string;
  forWho: string;
  includes: string[];
  length: string;
  // A "from" price for small fixed offers. null means the price is set in a proposal.
  from: Price | null;
  ask: "book" | "proposal" | "enquiry";
  page?: string;
};

export type GroupId = "advice" | "sovereign" | "security" | "training" | "content" | "ongoing";

export const groups: { id: GroupId; title: string; intro: string }[] = [
  {
    id: "sovereign",
    title: "Your own stack",
    intro:
      "Local-first, privacy-first company infrastructure built on open source, with private AI that runs on your servers. The method comes from my book Open for Business.",
  },
  {
    id: "security",
    title: "Security and governance",
    intro: "Reviews and readiness work for AI systems, ISO 27001 and the EU AI Act.",
  },
  {
    id: "training",
    title: "Training",
    intro: "Corporate courses with labs, delivered on site or online. Sold per day for the group. The full catalogue is on the training page.",
  },
  {
    id: "advice",
    title: "Advice",
    intro: "Short, paid time with me when you need a second opinion before a decision.",
  },
  {
    id: "content",
    title: "Rhetoric",
    intro: "Keynotes, panels, articles and white papers on AI, security and open source, written and delivered for your audience.",
  },
  {
    id: "ongoing",
    title: "Fractional Leadership",
    intro: "Senior AI and security leadership for a few days a month, for teams not ready for a full-time hire. I sit with the founders or the C-suite, own the architecture and risk decisions, and report to them.",
  },
];

export const packages: Package[] = [
  {
    id: "sovereign-assessment",
    group: "sovereign",
    title: "Sovereign stack assessment",
    forWho:
      "Firms of 20 to 300 people that want to cut licence spend, leave risky SaaS, or keep data and AI under their own control for GDPR, NIS2 or AI Act reasons.",
    includes: [
      "Inventory of your software, SaaS and data flows",
      "Licence-change and vendor lock-in risk",
      "Where your data lives and who can reach it, seen through GDPR transfer rules",
      "An open-source replacement map (files and office, chat, identity, passwords, security monitoring, ERP, workflows, private AI)",
      "A five-year cost comparison and the risks of the move",
      "A 90-day plan and a two-hour workshop with your management team",
    ],
    length: "2 to 3 weeks",
    from: { eur: 4500, usd: 6000 },
    ask: "book",
    page: "/work-with-me/sovereign-stack",
  },
  {
    id: "sovereign-pilot",
    group: "sovereign",
    title: "Sovereign stack pilot",
    forWho: "One department or up to 50 users, moved to a self-hosted base on your servers or an EU host.",
    includes: [
      "Identity and single sign-on, files and office, chat and passwords",
      "Backups with a tested restore",
      "Security monitoring and hardening to CIS benchmarks",
      "An admin runbook and two days of admin training",
      "Optional private AI module",
    ],
    length: "4 to 8 weeks",
    from: { eur: 12000, usd: 15000 },
    ask: "proposal",
    page: "/work-with-me/sovereign-stack",
  },
  {
    id: "private-ai",
    group: "sovereign",
    title: "Private AI on your own servers",
    forWho: "Teams that want answers from their own documents without sending them to a public AI service.",
    includes: [
      "Model choice for your hardware and local serving (Ollama or vLLM)",
      "Search over your documents with cited answers",
      "Access control per team",
      "An evaluation set of 50 to 100 real questions, scored",
      "A cost sheet and a runbook",
    ],
    length: "3 to 4 weeks",
    from: { eur: 6000, usd: 7500 },
    ask: "book",
    page: "/work-with-me/sovereign-stack",
  },
  {
    id: "support-retainer",
    group: "sovereign",
    title: "Support after a rollout",
    forWho: "Clients who ran a pilot or rollout with me and want it kept patched and tested.",
    includes: [
      "Updates and security patches",
      "Backup monitoring and one restore test a quarter",
      "A monthly report and a fixed number of change hours",
    ],
    length: "Monthly, six-month minimum",
    from: { eur: 750, unit: "a month", unitEs: "al mes" },
    ask: "enquiry",
  },
  {
    id: "ai-security-review",
    group: "security",
    title: "AI agent and LLM security review",
    forWho: "Teams shipping agents, chatbots or retrieval systems that touch real data or real tools.",
    includes: [
      "A data-flow diagram of the system",
      "A threat model per element (STRIDE)",
      "Checks for prompt injection, tool misuse, secrets and data leakage",
      "A control map covering agent identity, policy gates and logging",
      "A ranked fix list, with an optional retest",
    ],
    length: "1 to 3 weeks",
    from: { eur: 3500, usd: 4500 },
    ask: "book",
    page: "/work-with-me/ai-security-review",
  },
  {
    id: "iso-gap",
    group: "security",
    title: "ISO 27001 gap assessment",
    forWho: "Firms that need to know how far they are from certification, and what to fix first.",
    includes: [
      "Clauses 4 to 10 and Annex A checked against how you really work",
      "A risk view of the gaps",
      "A ranked plan with effort for each step",
    ],
    length: "About 1 week",
    from: { eur: 2500, usd: 3000 },
    ask: "book",
    page: "/work-with-me/iso-27001",
  },
  {
    id: "iso-readiness",
    group: "security",
    title: "ISO 27001 readiness to audit",
    forWho: "Firms of 1 to 25 people going for certification.",
    includes: [
      "Risk register and Statement of Applicability",
      "Policy set written for your firm",
      "An internal audit and an evidence pack for the certification body",
    ],
    length: "3 to 6 months, part-time",
    from: { eur: 7000 },
    ask: "proposal",
    page: "/work-with-me/iso-27001",
  },
  {
    id: "ai-governance",
    group: "security",
    title: "AI governance check",
    forWho: "Firms that use or build AI and need to know where they stand under the EU AI Act.",
    includes: [
      "An inventory of your AI systems",
      "EU AI Act risk scoping",
      "A map to NIST AI RMF and ISO/IEC 42001 controls",
      "A review process and a board briefing",
    ],
    length: "2 to 3 weeks",
    from: { eur: 4000, usd: 5000 },
    ask: "book",
  },
  {
    id: "training-day",
    group: "training",
    title: "Corporate training day",
    forWho: "Groups of up to 15. Courses on AI for project managers, incident response and forensics, private AI, and ISO 27001 in practice.",
    includes: ["Live delivery on site or online", "Workbook and hands-on labs", "Certificate of attendance"],
    length: "Per day; online half days possible",
    from: { eur: 1500, unit: "a day for the group", unitEs: "al día para el grupo" },
    ask: "proposal",
    page: "/training",
  },
  {
    id: "exec-briefing",
    group: "training",
    title: "Executive briefing",
    forWho: "Boards and leadership teams that need a clear view of AI and security risk.",
    includes: ["Two to three hours, built around your sector and your systems", "A short written summary afterwards"],
    length: "Half a day",
    from: { eur: 1200, usd: 1500 },
    ask: "enquiry",
    page: "/training",
  },
  {
    id: "course-design",
    group: "training",
    title: "Custom course design",
    forWho: "Training firms and in-house academies that need a course built for them.",
    includes: ["Outline, slides, labs and assessments", "Recorded video lessons with quizzes, if needed"],
    length: "Quoted per finished hour",
    from: { eur: 3000, unit: "per finished hour of material", unitEs: "por hora de material terminado" },
    ask: "proposal",
    page: "/training",
  },
  {
    id: "expert-call",
    group: "advice",
    title: "Expert call",
    forWho: "A decision on AI, security or open-source infrastructure that needs a second opinion.",
    includes: [
      "I read your material first",
      "A 60-minute video call",
      "A one-page note with next steps within two working days",
    ],
    length: "60 minutes",
    from: { eur: 150, usd: 175 },
    ask: "book",
  },
  {
    id: "advisory-block",
    group: "advice",
    title: "Advisory block",
    forWho: "Founders and leads who want to ask questions as they come up.",
    includes: ["5 or 10 hours, used within three months", "Email and calls, with written answers"],
    length: "Up to 3 months",
    from: { eur: 450, usd: 525, unit: "for 5 hours", unitEs: "por 5 horas" },
    ask: "enquiry",
  },
  {
    id: "article",
    group: "content",
    title: "Thought-leadership article",
    forWho: "Companies and publications that want a sourced piece on AI, security or open source.",
    includes: ["1,500 to 2,500 words with sources", "Diagrams where they help", "Two rounds of edits; bylined or ghostwritten"],
    length: "Per article",
    from: { eur: 600, usd: 700 },
    ask: "enquiry",
  },
  {
    id: "white-paper",
    group: "content",
    title: "White paper or technical guide",
    forWho: "Vendors and consultancies that need a long, sourced guide.",
    includes: ["4,000 to 8,000 words", "Diagrams and a review round with your experts"],
    length: "Per paper",
    from: { eur: 2500, usd: 3000 },
    ask: "enquiry",
  },
  {
    id: "talk",
    group: "content",
    title: "Keynote or conference talk",
    forWho: "Conferences, companies and universities.",
    includes: ["A talk built for your audience", "Q&A or a panel seat", "Online or in person"],
    length: "Per talk",
    from: { eur: 500, unit: "for an online talk (in person from EUR 1,500 plus travel)", unitEs: "por una charla en línea (presencial desde EUR 1.500 más viaje)" },
    ask: "enquiry",
    page: "/speaking",
  },
  {
    id: "fractional",
    group: "ongoing",
    title: "Fractional AI and security architect",
    forWho: "Start-ups and mid-size firms without a senior architect on staff.",
    includes: [
      "Architecture decisions and design reviews",
      "Vendor and security reviews",
      "Backlog oversight and a monthly report",
    ],
    length: "2 to 8 days a month, three-month minimum",
    from: { eur: 1800, usd: 2500, unit: "a month for 2 days", unitEs: "al mes por 2 días" },
    ask: "enquiry",
  },
];

export function packagesIn(group: GroupId) {
  return packages.filter((p) => p.group === group);
}

export function pkg(id: string) {
  const p = packages.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown package ${id}`);
  return p;
}

export function formatPrice(p: Price) {
  const eur = `EUR ${p.eur.toLocaleString("en-GB")}`;
  const usd = p.usd ? ` / USD ${p.usd.toLocaleString("en-GB")}` : "";
  return `From ${eur}${usd}${p.unit ? ` ${p.unit}` : ""}`;
}
