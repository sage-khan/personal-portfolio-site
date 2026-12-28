// Site-wide settings. Dan edits this file to change what the public site shows.

export const site = {
  name: "Sage Khan",
  fullName: "Muhammad Danyal \u201cSage\u201d Khan",
  role: "AI and Cybersecurity Professional",
  // The intro line under the name (Dan, 2026-12-27). Real roles only.
  roles: ["AI & CyS Professional", "MSCA PhD Scholar", "Published Author", "Rhetorician"],
  // Dan's LinkedIn headline (read 2026-12-28), used as the tagline in the footer and on About.
  tagline: "Secure Trustworthy Autonomous Semantic AI | Ontology, KG | DataOps, Blockchain & IoT | Author | Rhetorician",
  // The full LinkedIn headline, shown on About.
  headline:
    "Coder with Vibes developing Veritas, Symphysis & FaroCast | MSCA PhD Scholar | Author | Secure Trustworthy Autonomous Semantic AI | Ontology, KG | DataOps Blockchain & IoT | Polymath | Polyglot | Rhetorician | Ex-Navy",
  // Public address, used for canonical links, the sitemap and Open Graph cards. No trailing slash.
  // GitHub Pages is the default. A build for Cloudflare Pages or a custom domain sets SITE_URL (see DEPLOY.md).
  url: process.env.SITE_URL || "https://sage-khan.github.io/personal-portfolio-site",
  // Every enquiry goes to the SageQuest inbox (Dan, 2026-12-27).
  email: "thesagequestofficial@gmail.com",
  calendly: "https://calendly.com/sagekhan",
  location: "Granada, Spain",

  // PRICES. Approved by Dan on 2026-12-27. Shows the "from" prices in src/data/packages.ts and src/data/training.ts.
  showPrices: true,
  priceNote: "Prices exclude VAT. Fixed prices are agreed in writing before work starts.",

  // Patreon page (Dan, 2026-12-28: show its logo with the other writing platforms).
  // live turns on the Join button and tiers of /support once the membership tiers are published.
  patreon: { url: "https://www.patreon.com/c/SageKhan", live: false },

  // Vimeo and Rumble are linked only once they hold videos. Set to true when the first mirror is up.
  mirrorsLive: false,
};

export const links = {
  linkedin: "https://www.linkedin.com/in/sagekhan",
  linkedinPage: "https://www.linkedin.com/company/sagequestofficial/",
  x: "https://x.com/TheSageKhan",
  github: "https://github.com/sage-khan",
  youtube: "https://www.youtube.com/@sagequestofficial",
  substack: "https://sagequest.substack.com",
  medium: "https://sagequest.medium.com",
  instagram: "https://www.instagram.com/thesagequest",
  tiktok: "https://www.tiktok.com/@thesagequest",
  facebook: "https://www.facebook.com/thesagequest/",
  vimeo: "https://vimeo.com/sagequestofficial",
  rumble: "https://rumble.com/user/thesagequest",
  orcid: "https://orcid.org/0009-0001-5084-6122",
  linkedinNewsletter: "https://www.linkedin.com/newsletters/sagequest-7419497749416513536",
  linktree: "https://linktr.ee/sagekhanofficial",
  farocast: "https://github.com/farocast",
  veritas: "https://github.com/veritas-aidb",
  intelliwind: "https://www.intelliwind.eu/danyalkhansage",
  ugr: "https://www.ugr.es/personal/muhammad-danyal-khan",
  msca: "https://marie-sklodowska-curie-actions.ec.europa.eu/",
  cdf: "https://cd.foundation/dataops/",
  codered: "https://coderedpro.com/products/ai-algorithmic-auditing-in-action",
  linuxCourse: "https://github.com/sage-khan/thesagequest",
  symphysis: "https://pypi.org/project/symphysis/",
  text2office: "https://pypi.org/project/text2officeprocessor/",
  text2officeGithub: "https://github.com/sage-khan/text2officeprocessor",
  tbt: "https://muzamilhasan.com/podcast",
};

export const social = [
  { key: "linkedin", label: "LinkedIn", href: links.linkedin },
  { key: "youtube", label: "SageQuest on YouTube", href: links.youtube },
  { key: "instagram", label: "Instagram", href: links.instagram },
  { key: "x", label: "X", href: links.x },
  { key: "substack", label: "Substack", href: links.substack },
  { key: "medium", label: "Medium", href: links.medium },
  { key: "github", label: "GitHub", href: links.github },
  { key: "tiktok", label: "TikTok", href: links.tiktok },
  { key: "facebook", label: "Facebook", href: links.facebook },
] as const;

export type SocialItem = { key: string; label: string; href: string };

export function mailto(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
