import { links } from "./site";

export type LinkItem = { label: string; url: string };

export const publications: { title: string; venue: string; date: string; note: string; links: LinkItem[]; posts?: LinkItem[] }[] = [
  {
    title:
      "Enhancing LLM-Based Ontology and Knowledge Graph Creation via Formal Concept Analysis for Wind-Turbine Maintenance: From Class Recognition to Source-Grounded Construction",
    venue: "Complex Networks 2026, Granada",
    date: "December 2026",
    note: "Formal Concept Analysis guides a language model as it builds an ontology and a knowledge graph from wind-turbine maintenance documents, with every class traced to its source. Proceedings with Springer.",
    links: [],
    posts: [
      { label: "Why I Want Machines to Build Meaning", url: "https://sagequest.substack.com/p/why-i-want-machines-to-build-meaning" },
      { label: "Before AI Builds the Graph, Give It the Shape", url: "https://sagequest.medium.com/before-ai-builds-the-graph-give-it-the-shape-c8021af6894f" },
    ],
  },
  {
    title: "Code-Switched Urdu ASR for Noisy Telephonic Environment",
    venue: "arXiv",
    date: "2023",
    note: "A speech recognition system for Urdu mixed with English in noisy call-centre audio, built with a hybrid HMM and CNN-TDNN model. It reached a 5.2% word error rate.",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2307.12759" },
      { label: "Code", url: "https://github.com/sage-khan/code-switched-noisy-urdu-asr" },
    ],
  },
  {
    title: "Automatic Speech Recognition to Detect Malicious/Mal-intended Speech",
    venue: "Master's thesis, NUST",
    date: "2022",
    note: "Urdu speech-to-text with lattice-free MMI training, tested on real telephone audio.",
    links: [
      {
        label: "ResearchGate",
        url: "https://www.researchgate.net/publication/365349074_Automatic_Speech_Recognition_to_Detect_MaliciousMal-intended_Speech",
      },
    ],
  },
  {
    title: "IOT-based Smart Building Management",
    venue: "SES Journal",
    date: "2025",
    note: "Sensors, alerts and automatic breaker control for building safety.",
    links: [
      { label: "Journal", url: "https://sesjournal.com/index.php/1/article/view/284" },
      { label: "DOI", url: "https://doi.org/10.5281/zenodo.15253910" },
    ],
  },
  {
    title: "Design and Development of Next-Generation CNC Robotic Machine",
    venue: "SES Journal",
    date: "2025",
    note: "A laser-equipped CNC machine with intelligent control for multi-material work.",
    links: [
      { label: "Journal", url: "https://sesjournal.com/index.php/1/article/view/254/235" },
      { label: "DOI", url: "https://doi.org/10.5281/zenodo.15194642" },
    ],
  },
  {
    title: "Leveraging AI in Pharmacy & Clinical Pharmacy Transformative",
    venue: "Indus Journal of Bioscience Research",
    date: "2025",
    note: "A review of AI in drug discovery, prescribing and pharmacovigilance, with the data-protection and ethics questions it raises.",
    links: [{ label: "DOI", url: "https://doi.org/10.70749/ijbr.v3i5.1225" }],
  },
];

export const openSource: {
  name: string;
  what: string;
  status: string;
  links: LinkItem[];
}[] = [
  {
    name: "FaroCast",
    what: "An open-source publishing desk. You write once, it drafts each platform's version, and nothing goes out until you say yes. I run my own channels on it.",
    status: "Open source",
    links: [{ label: "GitHub", url: links.farocast }],
  },
  {
    name: "Veritas AI DB",
    what: "An ontology-driven data platform that routes industrial data across relational, graph, vector, search, time-series, object and ledger stores, with provenance for every record. The specification, ontology and adapters are open.",
    status: "Specification and adapters open",
    links: [{ label: "GitHub", url: links.veritas }],
  },
  {
    name: "Symphysis",
    what: "A local-first engine for expert-elicitation surveys (Best-Worst Method, AHP) run against panels of configured AI agents, with an audit trail and runs that work fully offline on local models.",
    status: "On PyPI",
    links: [{ label: "PyPI", url: links.symphysis }],
  },
  {
    name: "Text2OfficeProcessor",
    what: "Turns Markdown, text and HTML into Word, PowerPoint and Excel files from your own templates. The model only tags content, it never writes the final document, so every change can be checked.",
    status: "On PyPI",
    links: [
      { label: "PyPI", url: links.text2office },
      { label: "GitHub", url: links.text2officeGithub },
    ],
  },
  {
    name: "CD Foundation DataOps landscape",
    what: "The Continuous Delivery Foundation's map of open-source DataOps tools, with its categories, inclusion criteria and governance. I contribute as part of the DataOps Initiative.",
    status: "Community project",
    links: [{ label: "DataOps Initiative", url: links.cdf }],
  },
  {
    name: "Code-switched Urdu ASR",
    what: "Code and open data for the Urdu speech recognition paper.",
    status: "Open source",
    links: [{ label: "GitHub", url: "https://github.com/sage-khan/code-switched-noisy-urdu-asr" }],
  },
  {
    name: "Learn Linux with Rahim Ali",
    what: "A free Linux course from the classes of my late mentor Rahim Ali, with lesson notes and lab screenshots.",
    status: "Free course",
    links: [{ label: "GitHub", url: links.linuxCourse }],
  },
];

export const courses: { title: string; who: string; status: string; text: string; url?: string; cta?: string }[] = [
  {
    title: "AI Algorithmic Auditing in Action",
    who: "EC-Council Learning, on CodeRed",
    status: "Live",
    text: "About five hours across nine sections: machine learning basics, how to audit an algorithm, bias and fairness, explainability, ethics and the law. With a handbook, quizzes and a final assessment.",
    url: links.codered,
    cta: "See the course",
  },
  {
    title: "NetOps Demystified",
    who: "EC-Council Learning",
    status: "Coming soon",
    text: "From manual network administration to automated, tested network operations: software-defined networking, infrastructure as code with Ansible and Terraform, and observability.",
  },
  {
    title: "Hands-On Blockchain Forensics",
    who: "EC-Council Learning",
    status: "Coming soon",
    text: "Tracing transactions, attributing wallets and investigating smart-contract exploits with open-source tools and public chain data.",
  },
  {
    title: "Build Enterprise Private Blockchain Apps with Hyperledger Besu",
    who: "EC-Council Learning",
    status: "Coming soon",
    text: "A permissioned Ethereum network on Besu with QBFT consensus, privacy groups, smart contracts, hardening and monitoring, ending in a supply-chain provenance network.",
  },
  {
    title: "Learn Linux with Rahim Ali",
    who: "SageQuest, free",
    status: "Free",
    text: "Linux from the first command upwards, from the classes of my late mentor Rahim Ali. Lesson notes and labs are on GitHub, and the videos are on the SageQuest channel.",
    url: links.linuxCourse,
    cta: "Open the course",
  },
];

// Achievement cards on the About page (Dan, 2026-12-27: cards instead of a timeline). Facts only, two or three each.
export const achievements: { title: string; points: string[]; link?: LinkItem }[] = [
  {
    title: "Naval operations",
    points: [
      "Naval officer and seafarer for more than a decade, from bridge watches to maritime security patrols",
      "Operations, communication and the infrastructure that keeps a ship running",
      "Cyber and information warfare doctrine",
    ],
  },
  {
    title: "Cybersecurity",
    points: [
      "MSc in Cyber Security from NUST",
      "ISO/IEC 27001 Lead Auditor",
      "Security monitoring, private AI and open-source IT for a business-process outsourcing firm",
    ],
  },
  {
    title: "AI",
    points: [
      "Speech recognition for code-switched Urdu on noisy phone lines, published on arXiv",
      "Senior AI engineer at a US start-up, on image and voice pipelines",
      "Private language models and retrieval over company documents, on the client's own machines",
    ],
    link: { label: "arXiv", url: "https://arxiv.org/abs/2307.12759" },
  },
  {
    title: "Research",
    points: [
      "Doctoral research on IntelliWind EU at the Universidad de Granada, funded by Marie Sk\u0142odowska-Curie Actions",
      "Industrial secondment at Quantia Ingenier\u00eda y Consultor\u00eda",
      "Academic secondments at the University of Ljubljana and ETH Zurich",
      "Founder of Veritas AI DB, an ontology-driven data platform with provenance on every record",
    ],
    link: { label: "Research", url: "/research/" },
  },
  {
    title: "Author",
    points: [
      "Technical books with Taylor & Francis and Routledge on open source, third-party risk and coding with AI",
      "Creative Capital, on the art and business of cinema, with Business Expert Press",
      "Warrior | Philosopher: Rise of Reyes, an action novel",
    ],
    link: { label: "Books", url: "/books/" },
  },
  {
    title: "Educator",
    points: [
      "Taught at various universities and institutes including NUST-PNEC, IU and BUKC",
      "Developed courses for EC-Council on AI auditing, blockchain and NetOps",
      "Corporate workshops on AI, security and open source",
    ],
    link: { label: "Training", url: "/training/" },
  },
  {
    title: "Rhetorician",
    points: [
      "Led MUNINP II, a national Model United Nations conference, as Director General",
      "Appeared on Frontline (News 99), NTN News, Cloud Native FM and Thought Behind Things",
      "Talks and webinars for the CD Foundation, AI Indus Week and the AI Center of Pakistan",
    ],
    link: { label: "Speaking", url: "/speaking/" },
  },
  {
    title: "SageQuest",
    points: [
      "Long conversations that join technology with philosophy, psychology and science",
      "Plain explainers for people who want to understand how AI works",
      "Learn Linux as taught by Rahim Ali, my late mentor",
    ],
    link: { label: "Podcast", url: "/podcast/" },
  },
  {
    title: "Open source",
    points: [
      "Veritas AI DB, Symphysis, FaroCast and Text2OfficeProcessor",
      "Active member of the CDF DataOps Initiative and AI SIG",
      "Local-first, open-source-first stacks for companies that want their data at home",
    ],
    link: { label: "Projects", url: "/open-source/" },
  },
];
