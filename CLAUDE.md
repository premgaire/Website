# CLAUDE.md: premgaire.com.np

Astro site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. Content lives in `src/data/*.yaml` and `src/content/**/*.md` (see MAINTENANCE.md).

## Read first, every session
1. `SITE-FACTS.md`: the single source of truth for facts, numbers, dates and decisions. It overrides anything else in this repo, including CONTENT-REVIEW.md.
2. `MAINTENANCE.md`: where each piece of content lives.

## Rules
- Never invent facts, numbers, clients, testimonials or credentials. If something is not in SITE-FACTS.md or the existing content, ask Prem.
- Never publish Prem's personal phone number, personal email, home address, referees' details, or anything SITE-FACTS.md lists under "Keep off the site".
- Advertising: Google AdSense runs on this site (decided 14 Dec 2026; see SITE-FACTS.md → Privacy). Do not add other ad networks, and do not remove or disable AdSense unless Prem asks.
- Plain, confident English; British spelling, as the site already uses.
- Before committing: run `npm run build` and fix any error. Show Prem the diff and a summary, and push to `main` only after he says yes.
- After any change to facts or decisions: update SITE-FACTS.md (including its change log) in the same commit, and tick off the matching item in CONTENT-REVIEW.md.

## Hand-off to the claude.ai project (WEB-01)
At the end of a work session, add one dated line to the change log in SITE-FACTS.md saying what changed and what is still open. Prem's other Claude project reads this file from GitHub to stay in sync.
