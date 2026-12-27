import { links } from "./site";

export type LinkItem = { label: string; url: string };

export const publications: { title: string; venue: string; date: string; note: string; links: LinkItem[] }[] = [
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
    what: "The map of open-source DataOps tools I lead for the Continuous Delivery Foundation: categories, inclusion criteria and governance.",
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
    status: "In production",
    text: "From manual network administration to automated, tested network operations: software-defined networking, infrastructure as code with Ansible and Terraform, and observability.",
  },
  {
    title: "Hands-On Blockchain Forensics",
    who: "EC-Council Learning",
    status: "In production",
    text: "Tracing transactions, attributing wallets and investigating smart-contract exploits with open-source tools and public chain data.",
  },
  {
    title: "Learn Linux with Rahim Ali",
    who: "SageQuest, free",
    status: "Free",
    text: "Linux from the first command upwards, from the classes of my late mentor Rahim Ali. Lesson notes and labs are on GitHub; videos go up on the SageQuest channel.",
    url: links.linuxCourse,
    cta: "Open the course",
  },
];

export const trainingCourses: { title: string; format: string; text: string; topics: string[] }[] = [
  {
    title: "Grounded AI for Project Managers",
    format: "Two-day accelerator or six-week bootcamp",
    text: "For project and programme managers who want AI to help with planning, reporting and risk without handing over their judgement. The two-day version ran its first cohort in November 2026.",
    topics: ["Where AI helps a project and where it misleads", "Prompting with your own documents", "Checking AI output before it reaches a client", "Data protection rules for project teams"],
  },
  {
    title: "Evidence First: incident response and digital forensics",
    format: "One day to five days, or a one-month bootcamp",
    text: "Linux-first and built on open-source tools. From the first 24 hours of an incident to a full forensic examination, with AI agents used carefully as helpers.",
    topics: ["The first 24 hours", "Evidence handling (ISO/IEC 27037)", "Linux forensics", "Writing a report that holds up"],
  },
  {
    title: "Private AI on your own servers",
    format: "One or two days",
    text: "For IT teams that want to run language models and document search in-house. Hardware sizing, serving, access control and evaluation.",
    topics: ["Choosing a model for your hardware", "Ollama and vLLM", "Search over your documents with citations", "Measuring answer quality"],
  },
  {
    title: "ISO 27001 and supplier risk in practice",
    format: "One or two days",
    text: "How to build an information security management system that people use, and how to assess suppliers, including AI vendors.",
    topics: ["Risk assessment and the Statement of Applicability", "Internal audit", "Third-party and AI vendor risk", "Evidence for the certification body"],
  },
  {
    title: "Auditing AI systems",
    format: "One or two days",
    text: "Built on my EC-Council course. How to test an AI system for bias, drift and failure, and what the EU AI Act expects.",
    topics: ["Audit planning for AI", "Bias and fairness tests", "Explainability", "EU AI Act duties"],
  },
];

export const timeline: { when: string; title: string; text: string }[] = [
  {
    when: "The naval years",
    title: "At sea and in the ops room",
    text: "I served in the Navy for more than a decade, in the cyber and maritime domain. I stood watches on ships, built and led incident response teams, and later taught young officers digital forensics, ethical hacking and security governance.",
  },
  {
    when: "2022",
    title: "MSc in Cyber Security",
    text: "Finished my master's at NUST with a 4.0 CGPA and a gold medal. My thesis was a speech recognition system for noisy Urdu telephone calls.",
  },
  {
    when: "2023 to 2024",
    title: "Open-source infrastructure for a real company",
    text: "For a business-process outsourcing firm in Pakistan I set up a security operations centre on Wazuh, a private language model on Ollama, ERPNext, password management and remote access, all on their own machines.",
  },
  {
    when: "2024",
    title: "Lead auditor and lecturer",
    text: "Qualified as an ISO/IEC 27001 Lead Auditor. Taught generative AI, incident response and digital forensics at Iqra University and Bahria University in Karachi.",
  },
  {
    when: "2025",
    title: "First book, new country",
    text: "Open for Business came out with Taylor & Francis. I became project lead of the CD Foundation's DataOps Initiative, worked as a senior AI developer for a US start-up, and moved to Granada for a Marie Sk\u0142odowska-Curie PhD.",
  },
  {
    when: "2026",
    title: "Courses, tools and a channel",
    text: "My EC-Council course went live on CodeRed. I published Symphysis and Text2OfficeProcessor on PyPI, founded Veritas AI DB, spent the second half of the year on an industry secondment with Quantia Ingenier\u00eda y Consultor\u00eda, open-sourced FaroCast and started the SageQuest channel.",
  },
];

export const languages = [
  "English and Urdu (fluent)",
  "Spanish (B2)",
  "Arabic (A2)",
  "Russian (A1)",
  "Punjabi and Pashto (spoken)",
];
