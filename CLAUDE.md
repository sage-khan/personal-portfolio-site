@AGENTS.md

## Session continuity

Before ending a work session (or before any operation that could discard context — a large refactor, a risky git operation, or just wrapping up), append a short dated entry to `.claude/SESSIONS.md` (create it if it doesn't exist yet): what was asked, what actually changed, and what's left / next steps. Keep entries to a few bullets, newest entry at the top. This is a durable, git-tracked record that survives editor undo, a crashed terminal, or a fresh session picking up unfinished work — check it first when resuming.

## Standard rule layout (sage-khan repos, 2026-10-14)

**Owner:** Muhammad Danyal ("Dan" / "Sage") Khan, GitHub `sage-khan`. Commits and content are attributed to him and any named human co-authors only; never add an AI co-author line (see `writing-style.md`).

**Read first:** `.claude/rules/project-details.md` for scope, structure and status.

### Always-on rules (`.claude/rules/`)

| File | Covers |
|---|---|
| `code-review-guidelines.md` | Devin Code Review Guidelines |
| `diagrams.md` | Diagram Handling Rules: Universal Mandates |
| `file-read-write.md` | File Reading and Writing Guidelines |
| `gitops.md` | GitOps Rules for This Repository |
| `project-details.md` | Personal Portfolio Site: Project Details |
| `software-directory-structure-guide.md` | Devin Standard Project Structure & Architecture Ruleset |
| `writing-style.md` | Writing Style and Authorship Rules |
| `web-writing.md` | Writing for the website: headlines, no internal process on pages, credentials once, card titles, photos (Dan, 2026-12-28) |

### On-demand rules (path-scoped, outside the 150k always-on budget)

These files have `paths:` frontmatter: Claude Code loads them only when a matching file is read or edited, so they do not count toward the instruction limit. **When a task of the kind below starts, read the file first, even before any matching file is opened.** Never move a behaviour rule (authorship, no em dashes, citation format, save-before-read, secrets, agent cap) into a path-scoped file.

| Task | Read first |
|---|---|
| Docker, Kubernetes, IaC, CI/CD, monitoring or deployment work | `devops.md` |
| Any `.drawio` work | `diagram-drawio.md` |
| PDF, Office or image extraction | `file-conversion-non-text.md` |
| Large data files, chunked or atomic edits | `file-io-detail.md` |
| Docker, CI, Terraform, Kubernetes, dependency or pre-commit changes | `gitops-hardening.md` |
| Creating or restructuring a code project | `software-directory-structure-detail.md` |

### Agent and subagent concurrency

Never launch more than 2 Agent/Task subagents at once without asking Dan first, counting subagents a task spawns internally. Usage headroom on this account is limited: on 2026-08-31, 8 parallel agents exhausted the session cap and every in-flight agent failed.

Originals and backups from the 2026-10-14 setup: `.claude/rule-backups-2026-10-14-instruction-budget-split/`.

## Splitting Oversized Rule Files (Dan, 2026-12-05)

Claude Code warns when the always-on instructions (every CLAUDE.md plus each rule file without `paths:` frontmatter) pass
150k characters, and splitting one always-on file into several always-on files saves nothing. So when an always-on rule
file grows past about 10k characters, or the repo's always-on total passes about 135k, split that file by sub-topic in
the same pass. A short always-on core keeps the rules that must apply every turn, while procedure and reference detail
move into path-scoped files (on 2026-12-05 agentic experiment design became a core plus planning, run and quality parts,
and writing style a core plus an email part). Each new file gets a row in the task table of this CLAUDE.md, started if
there is none, so it is read at the start of that kind of task even before a matching file is opened. Behaviour rules
(no em dashes, the colon rules, citation format, authorship, save-before-read, secrets, agent cap) never leave the core,
even when the core stays over the threshold. Back up every original under `.claude/rule-backups-<date>-<label>/` first,
and check by script that each line of the original survives in the new files. A file mirrored in other repos is split
the same way in every repo that holds it. Mirrored in `~/.claude/CLAUDE.md` and the CLAUDE.md of every sage-khan repo;
change all together.

## Design and video skills (Dan, 2026-12-27)

Installed globally in `~/.claude/skills`, so they work in this repo too:

- `/awesome-design-md`: before any UI, page or dashboard work, read this repo's `DESIGN.md` (write one from the skill first if
  there is none), borrow rules from the reference systems, never a company's identity, and check by screenshots.
- `/watch`: watch a YouTube video or a local film (frames plus captions, read locally).

## Coding and video skills (Dan, 2026-12-27)

- **ponytail** (DietrichGebert/ponytail): write the least code that does the job; `/ponytail-review` before a commit. JetBrains measured about 15 % less code and 10 % lower cost on real tasks.
- **Matt Pocock skills** (mattpocock/skills): engineering skills (diagnosing bugs, TDD, planning, PRDs); run `/setup-matt-pocock-skills` once per repo.
- **skill-inspector** with the `skillspector` CLI (NVIDIA): scan any new skill before installing it (`skillspector scan <dir> --no-llm`).
- **watch**: watch a YouTube video or a local film (frames plus transcript) before writing about it or cutting it.

The first two are enabled for this repo in `.claude/settings.json`; all four are installed for the user on the laptop.
