// Site-wide settings. Dan edits this file to change what the public site shows.

export const site = {
  name: "Sage Khan",
  fullName: "Muhammad Danyal \u201cSage\u201d Khan",
  role: "AI and Cybersecurity Engineer",
  // Public address, used for canonical links, the sitemap and Open Graph cards. No trailing slash.
  // GitHub Pages is the default. A build for Cloudflare Pages or a custom domain sets SITE_URL (see DEPLOY.md).
  url: process.env.SITE_URL || "https://sage-khan.github.io/personal-portfolio-site",
  email: "sagekhanofficial@gmail.com",
  calendly: "https://calendly.com/sagekhan",
  location: "Granada, Spain",

  // PRICES. Approved by Dan on 2026-12-27. Shows the "from" prices in src/data/packages.ts and src/data/training.ts.
  showPrices: true,
  priceNote: "Prices exclude VAT. Fixed prices are agreed in writing before work starts.",

  // Patreon. TODO(Dan): put the page URL here and set live to true once the Patreon page is published.
  patreon: { url: "https://www.patreon.com/", live: false },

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
  linktree: "https://linktr.ee/sagekhanofficial",
  farocast: "https://github.com/farocast",
  veritas: "https://github.com/veritas-aidb",
  intelliwind: "https://www.intelliwind.eu/danyalkhansage",
  intelliwindLinkedin: "https://www.linkedin.com/company/intelliwind/",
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
  { key: "youtube", label: "YouTube", href: links.youtube },
  { key: "substack", label: "Substack", href: links.substack },
  { key: "medium", label: "Medium", href: links.medium },
  { key: "x", label: "X", href: links.x },
  { key: "instagram", label: "Instagram", href: links.instagram },
  { key: "tiktok", label: "TikTok", href: links.tiktok },
  { key: "facebook", label: "Facebook", href: links.facebook },
  { key: "github", label: "GitHub", href: links.github },
] as const;

export function mailto(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
