export type Book = {
  id: string;
  title: string;
  subtitle?: string;
  status: "Published" | "Forthcoming";
  publisher: string;
  date: string;
  coAuthors?: string[];
  url?: string;
  blurb: string;
  posts?: { label: string; url: string }[];
};

export const books: Book[] = [
  {
    id: "open-for-business",
    title: "Open for Business",
    subtitle: "Harnessing the Power of Open Source in the Corporate World",
    status: "Published",
    publisher: "Taylor & Francis",
    date: "2025",
    coAuthors: ["Rahim Ali"],
    url: "https://www.taylorfrancis.com/books/mono/10.1201/9781003536314/open-business-muhammad-danyal-khan-rahim-ali",
    blurb:
      "How a company can run on open source, from licensing history to the cases where corporate control went wrong. It is the base of my sovereign stack work.",
    posts: [{ label: "How the book began", url: "https://sagequest.medium.com/open-for-business-harnessing-the-power-of-open-source-in-the-corporate-world-1ee402aa3d8b" }],
  },
  {
    id: "warrior-philosopher",
    title: "Warrior | Philosopher: Rise of Reyes",
    status: "Published",
    publisher: "Amazon Kindle Direct Publishing",
    date: "2025",
    url: "https://www.amazon.com/dp/B0FT6DRV3D",
    blurb:
      "A novel about an MMA fighter who rebuilds his career and himself after loss, caught between a bioethicist father and a Stoic grandfather.",
  },
  {
    id: "third-party-risk",
    title: "Third-Party Risk Assessment with AI",
    subtitle: "A Comprehensive Guide for the Digital Age",
    status: "Forthcoming",
    publisher: "Routledge (Auerbach Publications)",
    date: "December 2026",
    coAuthors: ["Hameed Afzal", "Haq Nawaz Khan"],
    url: "https://www.routledge.com/Third-Party-Risk-Assessment-with-AI-A-Comprehensive-Guide-for-the-Digital-Age/Afzal-Khan-Khan/p/book/9781041374503",
    blurb:
      "A practical handbook for assessing and monitoring vendor and supplier risk, with checklists, scoring models and the places where AI helps.",
  },
  {
    id: "coder-with-vibes",
    title: "Coder with Vibes, Not a Vibe Coder",
    status: "Forthcoming",
    publisher: "Taylor & Francis",
    date: "April 2027",
    coAuthors: ["Rahim Ali", "Syeda Ayesha Zeeshan"],
    url: "https://www.taylorfrancis.com/books/mono/10.1201/9781003747574/coder-vibes-dan-sage-khan-rahim-ali-syeda-ayesha-zeeshan",
    blurb:
      "How to use AI coding assistants and still own, understand and answer for every line you ship.",
    posts: [{ label: "AI Vibe Coding and Policy Enforcement", url: "https://sagequest.medium.com/ai-vibe-coding-and-policy-enforcement-9a241ef97926" }],
  },
  {
    id: "creative-capital",
    title: "Creative Capital",
    subtitle: "Rebuilding the Art and Business of Modern Cinema",
    status: "Forthcoming",
    publisher: "Business Expert Press",
    date: "January 2027",
    coAuthors: ["Mareeha Noor", "Syeda Ayesha Zeeshan"],
    blurb: "Frameworks for the balance between art and business in film, worked through franchise case studies.",
  },
];
