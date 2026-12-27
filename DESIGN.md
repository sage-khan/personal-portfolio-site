---
version: "1.0"
name: Sage Khan personal site (SageQuest brand)
description: >
  The design system of https://sage-khan.github.io/personal-portfolio-site/. Quiet, text-first and editorial,
  on the SageQuest palette: a deep teal ground for headers and closing bands, a pale teal-white canvas for reading,
  one cyan line colour for kickers and links on the ground, and one blue accent for actions on the canvas.
  Rules borrowed (not identity) from the editorial references in ~/.claude/skills/awesome-design-md
  (ghost, wired, notion, anthropic). Source of truth for the tokens: src/app/globals.css.

colors:
  ground-1: "#103945"
  ground-2: "#163E43"
  ground-3: "#113034"
  line: "#58B8D0"
  swirl: "#0098B5"
  ring: "#1E7BAD"
  caption: "#081E25"
  light:
    background: "#F4F8F9"
    foreground: "#0B2A33"
    panel: "#FFFFFF"
    panel-border: "#D3E3E8"
    muted: "#45626B"
    accent: "#1E7BAD"
    accent-strong: "#155F87"
    on-accent: "#FFFFFF"
    soft: "#E6F1F4"
  dark:
    background: "#0C2A32"
    foreground: "#E9F2F4"
    panel: "#133C45"
    panel-border: "#24535D"
    muted: "#A8C3CA"
    accent: "#58B8D0"
    accent-strong: "#7FCBDD"
    on-accent: "#081E25"
    soft: "#163E47"

typography:
  display:
    fontFamily: Antonio, "Arial Narrow", sans-serif
    transform: uppercase
    use: page titles, section titles, card titles in the achievements grid, stat values
  body:
    fontFamily: Montserrat, system-ui, sans-serif
    fontSize: 16px
    lineHeight: 1.65
  kicker:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: 600
    transform: uppercase
    letterSpacing: 0.2em
  role-line:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: 600
    transform: uppercase
    letterSpacing: 0.14em

rounded:
  sm: 4px     # role tags on phones
  md: 6px     # buttons, icon buttons
  lg: 8px     # cards, photos, FAQ blocks
  full: 9999px  # status pills only

spacing:
  section-y: 64px mobile, 96px desktop
  container: 1152px (max-w-6xl) with 20px side padding
  card-padding: 24px
---

# DESIGN.md

## Overview

A personal site for one person with several roles: AI and security professional, MSCA PhD researcher, author,
rhetorician and podcast host. The page should read like a well-made magazine about one person's work, not like a
software landing page. Text carries the weight. Photos are of Sage only, taken from the 2021 studio shoot and older
pictures, serious and sharp. Colour comes from the SageQuest brand and nowhere else.

Borrowed rules, with where they come from:

- Alternate full-width bands (canvas, tint, dark ground) for rhythm instead of rules between sections (ghost).
- One accent per page, used on the closing call to action and nowhere loud elsewhere (ghost).
- Hairlines and surface contrast carry depth; no drop shadows on cards (wired, anthropic).
- Lists of stories are separated by top rules, not boxed (anthropic, wired).
- Rectangular, sober geometry: buttons on small corners, never pills (notion, wired).
- A strong display face for headlines, a plain sans for everything else, each with one job (wired).

## Colors

- **Ground** (`ground-1` to `ground-3`, a vertical gradient, optionally with the dot grain `.ground-grain`): page
  headers, the home hero, the closing call-to-action band and the footer. Text on it is white or `white/80`.
- **Line** `#58B8D0`: kickers, links and icons on the ground, the "Book a call" button on the ground
  (`GroundButton`, text in `caption`). Never used for body text on the light canvas.
- **Accent** `#1E7BAD` (light) / `#58B8D0` (dark): primary buttons, links and card titles on the canvas.
- **Canvas** `background`, **panel** for cards, **soft** for tinted bands (`Section tint`).
- **Muted** for secondary text inside cards. Body text stays `foreground`.
- No gold, no plain navy, no colours taken from platform logos. Platform icons are drawn in `currentColor`.

## Typography

- Antonio, uppercase, for display only: page title, section title, achievement card titles, stats. Never for body,
  buttons or metadata.
- Montserrat for everything else. Body 16px at 1.65 line height; small print 14px; never lighter than regular.
- Kickers: 12px, semibold, uppercase, tracked 0.2em, in `accent` on canvas and `line` on the ground.
- The role line under the name (`RoleLine`) reads "AI & CyS Professional | MSCA PhD Researcher | Published Author |
  Rhetorician | Podcaster". On phones the pipes are hidden and each role sits in a small outlined tag, so no line
  ever starts with a separator.

## Layout

- Container 1152px with 20px side padding. Sections 64px vertical on phones, 96px on desktop.
- Page header: text left, photo right (photo hidden below `md`). Buttons, then the platform icon row, under the intro.
- Story pages use a 1.4 : 1 text-to-photo split; photos stack in the narrow column.
- Grids: 3-up cards on desktop, 2-up on tablet, 1-up on phones.

## Elevation and Depth

- Flat. Cards are `panel` with a 1px `panel-border` hairline; no shadows.
- Photos in page headers get a 4px `line/60` frame and 8px corners; that is the only framed element.
- Depth between sections comes from band colour (canvas, soft tint, ground), never from shadows.

## Shapes

- Buttons and icon buttons: 6px corners. Cards and photos: 8px. Status pills (course status) are the only fully
  round element.
- Left border accents (4px `accent`, or 2px `accent/40` on list items) mark formats and achievement facts.

## Components

- **ButtonLink / GroundButton**: one or two words ("Book a call", "Apply", "Email", "Proposal", "Packages").
  Never a sentence. One primary per view, a ghost button beside it at most.
- **SocialIcons**: LinkedIn, YouTube, Instagram, X, Substack, Medium, GitHub, TikTok, Facebook as Simple Icons
  SVG paths (CC0), 20px, each with an `aria-label` and a title. Vimeo and Rumble appear only when
  `site.mirrorsLive` is true. Shown after "Book a call" in headers, in the closing band and in the footer.
- **PlatformButton**: an outlined button with a platform icon and one word (Substack, Medium, LinkedIn, Watch).
  Replaces every "Subscribe on X" or "Follow on Y" button.
- **Section**: kicker plus a title of one to three words, Title Case or a short phrase ("Line of Research",
  "Publication", "Achievements", "Off Duty", "Themes", "Be a Guest"). Never "What I work on", "Why I think X",
  "Questions buyers ask" or any title that describes the section instead of naming it.
- **Achievement card**: display title in accent, two or three concrete facts as a list with a 2px left rule,
  an optional one-word link at the foot. Replaces timelines.
- **CtaBand**: dark ground, short title ("Let's Talk", "Newsletter", "On the Mic?"), one sentence, a primary and
  optional ghost button; social icons when the primary is the booking link.
- **Links**: plain names for profiles ("IntelliWind EU", "UGR", "ORCID", "Veritas AI DB"). No raw IDs, no
  "My ... profile", no duplicate links to the same place in one block.

## Do's and Don'ts

### Do

- Name sections in one or two punchy words; let the content say the rest.
- Use platform icons instead of wordy buttons.
- Vary sentence openings and keep "I" rare; facts over self-description.
- Use photos of Sage alone, from the studio shoot or older pictures, compressed to WebP under 400 KB, with the
  photographer credited in a caption where the photo carries a studio mark.
- Link IntelliWind EU (`intelliwind.eu/danyalkhansage`) and UGR (`ugr.es/personal/muhammad-danyal-khan`) wherever
  the PhD is mentioned.
- Send every enquiry to the SageQuest inbox through `site.email`; bookings go to `calendly.com/sagekhan`.

### Don't

- No em dashes, no hype words (leverage, robust, seamless, crucial, journey, landscape), no "I am X, Y and Z" chains.
- No label-colon sentences ("The result: ..."); colons only before lists.
- No timelines, no languages block, no "Full CV on LinkedIn".
- No rank, no "Pakistan Navy"; the year count ("thirteen years") appears on the About page only.
- No claim to lead the CD Foundation DataOps Initiative; he is part of it and of the AI SIG.
- No shadows, no pill buttons, no emoji, no generated faces, no recent photos unless Sage picks them.

## Responsive Behavior

| Width | Changes |
|---|---|
| < 640px | Single column. Header photo hidden. Role line as outlined tags. Icon row wraps under the buttons. |
| 640 to 767px | Cards 2-up where the grid allows. Role line with pipes. |
| 768 to 1023px | Header photo appears beside the text. Story split 1.4 : 1. |
| 1024px and up | Cards 3-up. Footer in four columns, icon row on one line. |

Touch targets: buttons 44px high, icon links 36px square (20px icon plus padding).

Check every change by building, taking headless Chrome screenshots at 1366px and 390px, and reading them against
the Do's and Don'ts before pushing.
