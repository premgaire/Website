# Content review: items for Prem to confirm or supply

All content on the site comes from these sources:

1. **Prem Gaire – CV** (Google Doc, last updated September 2026)
2. **Prem Gaire – Short Bio** (Google Doc, May 2025)
3. **Prem Gaire – Website Content Pack** (Claude doc, November 2026), which was itself drawn from the CV
4. **Prem Gaire.png** headshot (Google Drive)

**`SITE-FACTS.md` now overrides this file.** Items resolved on 11 December 2026 are marked ✅.

Nothing has been invented. Where a source was silent or ambiguous, the item is listed below. Edit the named file to change anything (see MAINTENANCE.md).

## Please confirm

| # | Item | Where it appears | File to edit |
|---|---|---|---|
| 1 | ✅ **Reviewed 12 Dec 2026: kept as is.** **Doctoral plans.** The site says "I plan to deepen this work through doctoral research" (content pack wording). Your CV says you are "seeking a higher degree by research (MPhil/PhD)". Keep, reword or remove. | About, Research | `src/content/pages/about.md`, `research.md` |
| 2 | ✅ **Reviewed 12 Dec 2026: kept as is.** **Incubation figures** (5 cohorts; 130+ students in 30+ teams; 10+ teams incubated; 5 teams funded by UGC; 7+ collaboration agreements) come from the May 2025 short bio. Are they still current? | Home, Entrepreneurship | `src/pages/index.astro`, `src/pages/entrepreneurship.astro`, `src/content/projects/*.md` |
| 3 | ✅ **Reviewed 12 Dec 2026: kept as is.** **Research interests.** Your CV lists three (startup innovation, entrepreneurship education, digital technologies). Two more were added from your published and ongoing work: *business incubation and startup ecosystems* and *industry–academia–government collaboration*. Keep or remove. | Home, Research | `src/data/profile.yaml` |
| 4 | ✅ **Resolved 11 Dec 2026: grades verified** against the La Trobe academic record. The site now shows "Average mark 78.4% across 16 graded coursework subjects (9 A, 6 B, 1 C)", with no honours label, and the BBA GPA (3.61). | About | `src/data/cv.yaml` |
| 5 | ✅ **Reviewed 12 Dec 2026: kept as is.** **BBA thesis year** is shown as 2014 (the year your BBA ended). Correct it if different. | Publications | `src/data/publications.yaml` |
| 6 | ✅ **Superseded by SITE-FACTS.md** (11 Dec 2026): the site is services-first; research and publications stay as evidence. Original note: Following the new brief, the site presents you as an academic and ecosystem practitioner, not as a consultancy. The content pack's service offers (consulting, mentoring formats, pricing) are not listed as services; the Contact page invites collaboration, teaching, workshops and program work instead. | Contact, Home | `src/pages/contact.astro` |

## Please supply (optional, improves the site)

| # | Item | How to add |
|---|---|---|
| 7 | ✅ **Resolved 11 Dec 2026: entry removed** (no title, not published). Original note: **Title of the working paper** presented at the 2nd BIC National Research Conference (Nov 25, 2022). Currently shown as "Working paper presentation". | `src/data/activities.yaml` → `talks` |
| 8 | ✅ **Reviewed 12 Dec 2026: kept as is.** **Short abstracts** for the two journal articles. The current one-line summaries are restatements of the titles; replace them with your own wording or the published abstract. | `src/data/publications.yaml` → `summary` |
| 9 | ✅ **Resolved 11 Dec 2026: CV PDF added** at `public/documents/Prem-Gaire-CV.pdf` (no phone number or referees). | MAINTENANCE.md §6 |
| 10 | ✅ **Reviewed 12 Dec 2026: kept as is.** **Certificate links.** Your CV links training certificates in Google Drive. They were left off because their sharing settings couldn't be verified. If they are public and you want them on the site, add `link:` lines. | `src/data/activities.yaml` → `training` |
| 11 | ✅ **Reviewed 12 Dec 2026: kept as is.** **English summaries** of the two Naya Patrika op-eds, one sentence each. | `src/content/articles/2022-*.md` → `summary` |
| 12 | ✅ **Reviewed 12 Dec 2026: kept as is.** **Photo credit.** If the photographer requires attribution, tell me and I'll add a credit line. | `src/data/profile.yaml` → `photoAlt` / footer |

| 13 | ⏳ **Open (30 Dec 2026).** **Write the two op-ed English summaries** (300–500 words each, in your own words) in `src/content/articles/2022-01-18-effectual-logic.md` and `2022-02-18-how-to-revolutionise-entrepreneurship.md`, replacing the TODO line, then delete `noindex: true`. **Three draft outlines** in `src/content/articles/2027-*.md` (BIC Startups cohorts, UGC ESP, industry–academia links; the Chitwan, MVP and incubator articles were published on 30 Dec 2026): write each article under its headings, set the date and summary, then change `draft: true` to `false`. | Edit the files, or send me the text |

## Deliberately not published

- **"Entrepreneurship and Innovation in Nepal: Ten Perspectives for Rethinking the Future"** (Google Doc, 6 Nov 2026). It's an unpublished op-ed collection with its own newspaper publication strategy. Publishing it here first could stop newspapers accepting the articles. Once each article appears in print, add it to Insights (MAINTENANCE.md §3), with the full text or a link to the newspaper.
- **Manuscripts and drafts in your Drive**: the *JORT* special-issue manuscript, the mountain-tourism special-issue manuscript, the systematic review on entrepreneurship programs and policies in Nepal, the conceptual paper, and the BHM *Fundamentals of Entrepreneurship* textbook draft. Their submission status is unknown, and under-review work is often kept off public pages. If you want any listed, add them to `publications.yaml` with `type: working-paper`, with the status in `venue` (for example "Under review").
- **Phone number and referees' contact details**, for privacy.
- **Testimonials.** There are no real quotes yet.

## Professional email

The site uses **namaste@premgaire.com.np** everywhere (it is set once, in `src/data/profile.yaml`). ✅ **Done (confirmed 12 Dec 2026):** mail to this address is forwarded by Cloudflare **Email Routing** (Cloudflare → *Email → Email Routing*). Its MX and TXT records in Cloudflare DNS must stay in place.

## Services (added November 2026)

The Services page (`src/data/services.yaml`) is built from the service copy approved in the content pack, plus evidence from your CV and LinkedIn summary. Please confirm:

| # | Item |
|---|---|
| S1 | ✅ **Resolved 11 Dec 2026:** in person in Chitwan and across Nepal; paid online sessions on request (in `pricing:`). Original note: **Online sessions.** The site does not mention online delivery, because it was never confirmed. If you offer mentoring or consulting online, add "Online" to the relevant `formats`. |
| S2 | ✅ **Resolved 11 Dec 2026:** a free 30-minute intro call through the booking page (`booking:` in `profile.yaml`). Original note: **Free first call.** The content pack's optional "free 20-minute first call" is not included. Add it to `pricing:` if you want to offer it. |
| S3 | ✅ **Resolved 11 Dec 2026:** reply within 24 hours (Contact page and `pricing:`). Original note: **Reply time.** No reply time is promised. Add one (for example "within 2 working days") to `intro:` or `pricing:` if you like. |
| S4 | ✅ **Reviewed 12 Dec 2026: kept as is.** **Service names and scope.** "Business Consulting" is framed around planning, roadmaps, idea testing and financial literacy for small businesses, which matches your workshops and training. Remove or add topics to match what you want to sell. |
| S5 | ✅ **Reviewed 12 Dec 2026: kept as is.** **Privacy notice** (`src/pages/privacy.astro`) describes the analytics accurately but in general terms. Review it, and seek advice if you expect many visitors from the EU, whose rules may require a cookie-consent banner. |

## Google Tag Manager

✅ **Working (confirmed 12 Dec 2026):** a visit to the live site appears in the GA4 Realtime report. The container `GTM-P59FWP2H` is installed on every page. Tag Manager on its own records nothing: inside tagmanager.google.com, the container needs a **Google tag** (with your GA4 Measurement ID, `G-…`) firing on **All Pages**, and the container must be **published**. Use *Preview* in Tag Manager to confirm that it fires on premgaire.com.np.

## Google AdSense (added 14 December 2026)

AdSense (`ca-pub-2456507055874040`) is installed on every page, with `public/ads.txt`, and the Privacy page has an "Advertising" section. To finish in your AdSense account:

| # | Item |
|---|---|
| A1 | **Add the site:** *Sites → Add site* → `premgaire.com.np`, then **Request review**. Google checks the script and ads.txt. |
| A2 | **Turn on Auto ads** for the site (*Ads → By site*), so ads show while the site is under review and afterwards. |
| A3 | **Consent message:** *Privacy & messaging → European regulations* → create and publish the GDPR message. Google requires a certified consent message for visitors from the EEA, the UK and Switzerland. |
| A4 | **After approval:** tell Claude when you want ads disabled on this site. |
