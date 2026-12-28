export type Appearance = {
  id: string;
  title: string;
  outlet: string;
  date: string;
  kind: "TV" | "Podcast" | "Talk" | "Webinar" | "Workshop";
  summary: string;
  url?: string;
  article?: string;
};

export const appearances: Appearance[] = [
  {
    id: "tbt",
    title: "AI, open source and Pakistan's technology choices",
    outlet: "TBT podcast with Syed Muzamil Hasan Zaidi",
    date: "Dec 2026",
    kind: "Podcast",
    summary: "A long conversation on AI, open source, Pakistan's technology choices and what I build now.",
    url: "https://muzamilhasan.com/podcast",
  },
  {
    id: "marketing-ia",
    title: "Open-source AI and agentic marketing",
    outlet: "Marketing e IA podcast",
    date: "Jun 2026",
    kind: "Podcast",
    summary: "A bilingual episode on running company AI on open-source stacks and spotting \u201cagent washing\u201d in marketing tools.",
    url: "https://open.spotify.com/episode/4nV5vZcevivcBffxeZefTi",
    article:
      "https://sagequest.medium.com/enterprise-ai-without-the-enterprise-bill-the-expensive-part-of-ai-was-never-the-ai-13aa6f127f5f",
  },
  {
    id: "ntn",
    title: "The state of AI and cybersecurity in Pakistan",
    outlet: "NTN News",
    date: "Apr 2026",
    kind: "TV",
    summary: "A televised interview on breach data, gaps in digital infrastructure and what policy should do next.",
    url: "https://youtu.be/Uy4iJl4C6Jc",
    article:
      "https://sagequest.medium.com/on-ai-cybersecurity-and-pakistans-digital-future-reflections-from-my-ntn-news-interview-8814f3674ae3",
  },
  {
    id: "wind",
    title: "Pakistan's wind power potential",
    outlet: "Frontline with Tazmeen Javed, News 99",
    date: "Oct 2025",
    kind: "TV",
    summary: "Renewable energy in Pakistan and how the IntelliWind project applies AI to wind farms.",
    url: "https://youtu.be/M-xRRgxfxLY",
    article: "https://sagequest.medium.com/potential-of-pakistan-in-the-renewable-sector-0e7a748e95b5",
  },
  {
    id: "brain-drain",
    title: "Brain drain and bureaucracy",
    outlet: "Frontline with Tazmeen Javed, News 99",
    date: "Aug 2025",
    kind: "TV",
    summary: "Why talent leaves, and where AI and blockchain could help public-sector reform.",
    url: "https://youtu.be/hZrwIsi2JFY",
  },
  {
    id: "ai-jobs",
    title: "Will AI take jobs or create new ones?",
    outlet: "Frontline with Tazmeen Javed, News 99",
    date: "Apr 2025",
    kind: "TV",
    summary: "AI's effect on creative work, research and the future of jobs, with Saim Safder.",
    url: "https://www.youtube.com/watch?v=vLbHSUjsUx8",
  },
  {
    id: "internet",
    title: "What slow internet costs the economy",
    outlet: "News 99",
    date: "Feb 2025",
    kind: "TV",
    summary: "How poor connectivity hits productivity and competitiveness.",
    url: "https://youtu.be/Vp77fTwkQfg",
  },
  {
    id: "deepseek",
    title: "DeepSeek and the other large language models",
    outlet: "Frontline with Tazmeen Javed, News 99",
    date: "Jan 2025",
    kind: "TV",
    summary: "What DeepSeek meant for AI competition between China and the US, with Rahim Ali.",
    url: "https://www.youtube.com/watch?v=Z7YVXz4Z0Mg",
  },
  {
    id: "linux-kernel",
    title: "The state of the Linux kernel",
    outlet: "Cloud Native FM",
    date: "Jan 2025",
    kind: "Podcast",
    summary: "Linux kernel trends and what they mean for AI work, with Saim Safder.",
    url: "https://www.youtube.com/watch?v=nEcpNFMRo8Q",
  },
  {
    id: "mcp",
    title: "Model Context Protocol: hype, anti-pattern or standard?",
    outlet: "Cloud Native FM",
    date: "2025",
    kind: "Podcast",
    summary: "Whether MCP will become the common plug for AI tools.",
    article: "https://sagequest.medium.com/model-context-protocol-hype-or-anti-pattern-or-a-standard-0190049a6071",
  },
  {
    id: "cdf-webinar",
    title: "The DataOps landscape",
    outlet: "CD Foundation webinar",
    date: "2025",
    kind: "Webinar",
    summary: "How the DataOps Initiative sorts the open-source data tooling world.",
    url: "https://www.youtube.com/watch?v=SkJ33xHNQMQ",
  },
  {
    id: "ai-indus",
    title: "Don't let machines think for you",
    outlet: "AI Indus Week 2026 webinar",
    date: "Feb 2026",
    kind: "Webinar",
    summary: "Let AI do the donkey work and keep the judgement with people.",
    article:
      "https://sagequest.medium.com/dont-let-machines-think-for-you-the-architecture-of-human-ai-collaboration-59e00c0d7152",
  },
  {
    id: "ai-center",
    title: "AI and cybersecurity",
    outlet: "AI Center of Pakistan",
    date: "Feb 2024",
    kind: "Talk",
    summary: "Risks, controls and safe adoption of AI in organisations.",
  },
];

// "Featured On" cards (Dan, 2026-12-28: a visual card for each, with links). ids point into appearances.
export const featured: { name: string; show: string; kind: string; icon: string; channel: string; ids: string[] }[] = [
  { name: "News 99", show: "Frontline with Tazmeen Javed", kind: "TV", icon: "youtube", channel: "https://www.youtube.com/@News99HD1", ids: ["wind", "brain-drain", "ai-jobs", "deepseek", "internet"] },
  { name: "NTN News", show: "Interview", kind: "TV", icon: "youtube", channel: "https://www.youtube.com/@NTNNewsHD", ids: ["ntn"] },
  { name: "Thought Behind Things", show: "With Syed Muzamil Hasan Zaidi", kind: "Podcast", icon: "youtube", channel: "https://www.youtube.com/@ThoughtBehindThings", ids: ["tbt"] },
  { name: "Cloud Native FM", show: "With Saim Safder", kind: "Podcast", icon: "youtube", channel: "https://www.youtube.com/@cloudnativefm", ids: ["linux-kernel", "mcp"] },
  { name: "Marketing e IA", show: "Bilingual podcast", kind: "Podcast", icon: "spotify", channel: "https://open.spotify.com/episode/4nV5vZcevivcBffxeZefTi", ids: ["marketing-ia"] },
  { name: "CD Foundation", show: "Linux Foundation webinar", kind: "Webinar", icon: "youtube", channel: "https://www.youtube.com/watch?v=SkJ33xHNQMQ", ids: ["cdf-webinar"] },
];

export const talkTopics = [
  {
    title: "Own your stack",
    text: "Running a company on open source, and keeping data and AI under your own control. Costs, risks and the order to move in.",
  },
  {
    title: "Securing AI agents",
    text: "What goes wrong when agents get tools and data, and the controls that stop it. Prompt injection, identity, policy gates, logs.",
  },
  {
    title: "Auditing AI",
    text: "How to check an AI system for bias, drift and plain failure, and what the EU AI Act asks of you.",
  },
  {
    title: "AI for wind energy",
    text: "Digital twins, knowledge graphs and trustworthy data for autonomous wind farms, from my doctoral research.",
  },
  {
    title: "Coder with vibes",
    text: "Using AI coding assistants without losing ownership of the code. For engineering teams and their managers.",
  },
];
