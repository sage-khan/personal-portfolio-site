// The four numbers on the home page (Dan, 2026-12-28). Each opens a small box with the items and their links.
// Creative Capital and Text2OfficeProcessor added on Dan's word of 2026-12-28. Update the counts when they change.

import { links, site } from "./site";

export type HighlightItem = { name: string; note: string; url?: string };
export type Highlight = { id: string; value: string; label: string; items: HighlightItem[]; more?: { label: string; href: string } };

export const highlights: Highlight[] = [
  {
    id: "books",
    value: "5",
    label: "Books",
    items: [
      {
        name: "Open for Business",
        note: "Taylor & Francis, 2025",
        url: "https://www.taylorfrancis.com/books/mono/10.1201/9781003536314/open-business-muhammad-danyal-khan-rahim-ali",
      },
      { name: "Warrior | Philosopher: Rise of Reyes", note: "A novel, 2025", url: "https://www.amazon.com/dp/B0FT6DRV3D" },
      {
        name: "Third-Party Risk Assessment with AI",
        note: "Routledge, December 2026",
        url: "https://www.routledge.com/Third-Party-Risk-Assessment-with-AI-A-Comprehensive-Guide-for-the-Digital-Age/Afzal-Khan-Khan/p/book/9781041374503",
      },
      {
        name: "Coder with Vibes, Not a Vibe Coder",
        note: "Taylor & Francis, April 2027",
        url: "https://www.taylorfrancis.com/books/mono/10.1201/9781003747574/coder-vibes-dan-sage-khan-rahim-ali-syeda-ayesha-zeeshan",
      },
      { name: "Creative Capital", note: "Business Expert Press, January 2027" },
    ],
    more: { label: "Books", href: "/books/" },
  },
  {
    id: "courses",
    value: "4",
    label: "Courses",
    items: [
      { name: "AI Algorithmic Auditing in Action", note: "EC-Council Learning, on CodeRed", url: links.codered },
      { name: "NetOps Demystified", note: "EC-Council Learning" },
      { name: "Hands-On Blockchain Forensics", note: "EC-Council Learning" },
      { name: "Build Enterprise Private Blockchain Apps with Hyperledger Besu", note: "EC-Council Learning" },
    ],
    more: { label: "Courses", href: "/courses/" },
  },
  {
    id: "articles",
    value: "54",
    label: "Articles",
    items: [
      { name: "Substack", note: "The SageQuest", url: links.substack },
      { name: "Medium", note: "SageQuest on Medium", url: links.medium },
      { name: "LinkedIn", note: "The SageQuest newsletter", url: links.linkedinNewsletter },
      { name: "Patreon", note: "Members' notes", url: site.patreon.url },
    ],
    more: { label: "Authoring", href: "/writing/" },
  },
  {
    id: "tools",
    value: "4",
    label: "Tools",
    items: [
      { name: "Veritas AI DB", note: "Ontology-driven data platform for industrial AI", url: links.veritas },
      { name: "Symphysis", note: "Research-survey engine with a panel of AI agents", url: links.symphysis },
      { name: "FaroCast", note: "Local-first publishing desk that waits for your yes", url: links.farocast },
      { name: "Text2OfficeProcessor", note: "Markdown to Word, Excel and PowerPoint", url: links.text2office },
    ],
    more: { label: "Open Source", href: "/open-source/" },
  },
];
