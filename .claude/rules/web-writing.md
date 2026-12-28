# Writing for the Website (Dan, 2026-12-28)

Read before writing or changing any text on the site, in English or Spanish. Dan's review of 28 Dec 2026, shortened: the
copy made him look like a show-off, dumped text instead of headlines, leaked his own rule files onto the page, stacked
credentials, and used frames such as "Packages, not open-ended hours". Study how good sites write before writing.

## Why the first version went wrong

- It was written from the CV and the repo's rule files, so internal process ("the long version goes out on Substack first,
  Medium gets a shorter cut", "Papers are listed here once they are published", status words like "labs in build") became
  page copy.
- Credentials were repeated in the hero, the footer, the About intro and the Research intro (Navy, Marie Skłodowska-Curie,
  years served). A visitor reads that as boasting.
- Headlines described the format ("Packages, not open-ended hours", "Courses where people practise, not just listen")
  instead of telling the visitor what they get. Both are the banned "X, not Y" frame.
- Lists carried dates and trivia that age or say nothing ("live since December 2026").
- No reference sites were studied first. Sources now saved in `sage-blogs/00-misc/portfolio-site-sources/web-writing/` (kept private): NN/g found that copy which is
  concise (58 % better), scannable (47 %) and objective (27 %) together made a site 124 % more usable than promotional
  copy (Morkes and Nielsen 1997). SANS course cards show a short Title Case course name, level, length and number of labs,
  and nothing else.

## Rules

1. **Every page opens by welcoming the visitor and saying what the page offers them**, in one or two plain sentences.
   The headline is short, Title Case, and names the benefit or the subject. No format descriptions, no "X, not Y".
2. **Concise, scannable, objective.** One idea per sentence, short paragraphs, facts instead of adjectives. No marketing
   words and no self-praise. Write "we" or describe the work; keep "I" for the About story.
3. **Nothing internal reaches the page.** No platform workflow, no repo rules, no file names, no status of drafts, no
   "listed once published", no notes about what is pending.
4. **Credentials appear once**, in the About page and the footer bio. The hero states what Dan builds. The Navy is
   named in the About story only, never in the hero, never with a year count or rank. One naval picture on the site.
5. **Section titles are one to three words, Title Case** ("Line of Research", "Authoring", "Professional Domains").
   Card titles are short and in sentence case (Dan: "use sentence case, not Title Caps"). A card has its name, one line
   on what the reader can do afterwards, then facts (level, length, format, price) and at most three bullets.
6. **Lists name things the way Dan says them**: "Taught at various universities and institutes including NUST-PNEC, IU
   and BUKC"; "Active member of the CDF DataOps Initiative and AI SIG". No dates that only age.
7. **Numbers are short and clickable**: "4 Books", "4 Courses", "54 Essays", "3 Tools", each opening a small box with
   the items and their links.
8. **Show where to go, with logos**: where an article, podcast or appearance can be read or watched, show the
   platform's mark or a visual card with a link, not a line of text.
9. **Taglines are Dan's own words**: the LinkedIn headline (saved in `sage-blogs/00-misc/portfolio-site-sources/linkedin-headline-*.txt`) and his
   phrasings, such as "The SageQuest: thoughts and insights on AI, security, open-source technology and the people who
   build them".
10. **Pictures are Dan's choice**: sharp photos from his folders, no watermarks or event logos (crop them out), no black
    and white unless he picks it, no photographer credit unless he asks. Each page uses a different photo.
11. The house writing rules still hold: no em dashes, colons only before lists, no AI tells, "Dr" before doctors'
    names, professors and seniors by title.
12. **Before publishing**, read every page as a stranger: does each heading tell me what I get, is any sentence about the
    process rather than the visitor, does anything boast?

## Second review, 2026-12-28 (Dan)

- Words for Dan: Naval Officer, Seafarer or Maritime Domain Professional, never "sailor". His writing is "writing" and
  "newsletters" with thoughts, insights and research, never "essays".
- No counting show-off in lines ("Four courses for X, starting with Y"). Say what was done: "Developed courses for
  EC-Council on AI auditing, blockchain and NetOps".
- No text dumps: the LinkedIn headline belongs on LinkedIn, not pasted under an intro.
- Menu order: About, Services, Training, Research, Writing, Podcast, Contact.
- Dark mode is grey with a light touch of the logo's mint green; dark green ground made text hard to read.
- When Dan names a picture ("the green one I use as a thumbnail"), find that exact picture and show it to him by name;
  do not substitute a similar one.

## Third review, 2026-12-28 (Dan)

- The call is an invitation to think together: "A quick 20-minute call where we explore the problems in front of you and work
  out how to solve them together, through logic, sound procedures and the right tactics, techniques, tools and technology."
  Never "a free call", "tell me what worries you" or "an honest answer on whether I can help".
- Contact opens with "Let's Connect" and an invitation to share thoughts, insights and problems. No instructions on how to
  write, no reply times.
- No "PhD research on IntelliWind EU at UGR" in the footer.
- Anything a visitor can act on is a card with a button (`ActionCard` in `src/components/ui.tsx`), never a paragraph with a
  bare link under it. Two or more paragraphs in a row outside a story or an article become cards.
- Training cards are short and their button says "Learn more" and opens the course's own page.
- Titles for Dan come from his LinkedIn headline, never "AI and cybersecurity engineer", in any language.
