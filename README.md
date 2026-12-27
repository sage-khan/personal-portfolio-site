# sagekhan.com: personal site of Sage Khan

The site of Muhammad Danyal "Sage" Khan, AI and Cybersecurity Engineer and Marie Skłodowska-Curie PhD researcher
on [IntelliWind](https://www.intelliwind.eu/danyalkhansage) at the
[Universidad de Granada](https://www.ugr.es/personal/muhammad-danyal-khan). It presents his consulting, training,
writing and speaking, and shows his books, courses, open-source work, research and the SageQuest channels.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4, exported as a fully static site.
Deployment steps: [DEPLOY.md](DEPLOY.md).

## Pages

| Path | What it holds |
|---|---|
| `/` | Hero, three offers, the sovereign stack assessment, research, latest essays, podcast, outlets |
| `/work-with-me/` | Every package, grouped, with scope, length and how to start |
| `/work-with-me/sovereign-stack/` | Local-first, open-source company infrastructure with private AI |
| `/work-with-me/ai-security-review/` | Security review of AI agents and LLM systems |
| `/work-with-me/iso-27001/` | ISO 27001 gap analysis and audit readiness |
| `/training/`, `/courses/` | Corporate training catalogue; EC-Council courses and the free Linux course |
| `/speaking/`, `/podcast/` | Talks, interviews, the SageQuest Podcast and its channels |
| `/writing/`, `/books/` | Essays from the Substack and Medium feeds; books with publisher links |
| `/research/`, `/open-source/` | PhD, papers, ORCID; FaroCast, Veritas AI DB, Symphysis, Text2OfficeProcessor |
| `/about/`, `/thesis/` | Short biography and timeline; the worldview behind the work |
| `/partners/`, `/support/`, `/contact/` | For integrators and hosts; Patreon; contact by email and Calendly |
| `/privacy/`, `/aviso-legal/` | Privacy note; Spanish legal notice (template, fields to fill) |
| `/es/`, `/es/servicios/`, `/es/infraestructura-propia/`, `/es/contacto/` | Spanish pages |

## Where to change things

- `src/data/site.ts`: name, domain, email, Calendly, every profile link, the Patreon switch, and
  `showPrices` (off by default; prices show only when it is turned on).
- `src/data/packages.ts`: the service packages (scope, length, outcome, who it is for, starting prices).
- `src/data/books.ts`, `media.ts`, `work.ts`, `blogs.ts`: books, appearances and talks, courses, research,
  open source, timeline, and the fallback list of essays.
- `src/lib/rss.ts`: reads the Substack and Medium feeds at build time.
- `scripts/build_images.py`: rebuilds the photos, Open Graph cards, icons and brand marks from the source photos
  and the SageQuest brand folder. The source photos are not in this repository.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to out/
npm run lint
```

## Legacy

The earlier Docker setup (Nginx gateway, contact-form service) is kept in `legacy/` for reference only. The live
site does not use it; see `legacy/README.md`.

## Licence

No open-source licence has been chosen for this repository yet. Text, photos and brand marks belong to Muhammad
Danyal Khan. The Antonio font is under the SIL Open Font License (`src/fonts/Antonio-OFL.txt`).
