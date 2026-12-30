# SITE-FACTS: premgaire.com.np

The single source of truth for this website. Claude (in the claude.ai "Personal" project, WEB-01) and Claude Code both read this file. When a fact or decision changes, change it here first, then on the site.

Last updated: 30 December 2026 (Free resources page, op-ed summary stubs and six draft article outlines added; WEB-01)

## Positioning

- Services-first site (decided Nov 2026, reconfirmed 11 Dec 2026). This replaces the "academic and ecosystem practitioner" positioning noted in CONTENT-REVIEW.md item 6.
- Tagline: "Entrepreneurship Educator · Trainer · Startup Mentor"
- Research and publications stay on the site as evidence, behind the services.

## Confirmed numbers (use exactly these)

| Figure | Wording on site | Scope |
|---|---|---|
| 1,200+ | students taught | since 2019 |
| ~600 | workshop participants | approximate, all workshops |
| 30+ | startup teams supported | BIC Startups, 2019–2024 |
| 130+ | students in those 30+ teams | BIC Startups, 2019–2024 |
| 5 | incubation cohorts | BIC Startups, 2019–2024 |
| 10+ | teams selected for further incubation | BIC Startups, 2019–2024 |
| 5 | teams selected for UGC Nepal funding | BIC Startups, 2019–2024 |
| USD 40,000 | UGC Nepal Entrepreneurship Support Program (15,000 infrastructure and curriculum; 25,000 startup financing) | 2023/24 |
| NPR 300,000 | UGC Nepal Faculty Research Grant (co-investigator) | 2025 |
| 7+ | institutional collaboration agreements | Industry Connect, ongoing |

## Roles and dates

- Lecturer, Boston International College: Nov 2019 – present
- Assistant Director, Academic Activities, Skills and Collaboration, Boston International College: Apr 2026 – present (Lecturer role continues)
  - Source: BIC appointment letter, 1 April 2026. Never publish the letter, pay, benefits or staff names from it. Approved wording only: the one-line description "Leads academic enrichment, skills and career-readiness programs, short courses, and industry and institutional partnerships at BIC, alongside teaching." and the three bullets in `src/data/cv.yaml`; no extra claims or numbers.
- Assistant Director, BIC Startups: Nov 2019 – Oct 2024 (the incubation cohorts and their numbers belong to this period)
- Focal person, Industry Connect program: 2019 – present (ongoing, including collaboration agreements)
- Entrepreneurship and ecosystem work overall: 2019 – present

## Contact and booking

- Email: namaste@premgaire.com.np (receiving mail: forwarding set up in Cloudflare Email Routing, confirmed by Prem 12 Dec 2026). Keep the Email Routing MX and TXT records in Cloudflare DNS; do not change or delete them.
- Reply time: within 24 hours
- Phone: not published. Prem's personal number must never appear on the site. If a number is ever added, only the office number, and only with Prem's approval.
- Booking: free 30-minute intro call on Google Meet, booked through Prem's personal Google Calendar (premgaire.2007@gmail.com; the page shows only "Prem Gaire"). Weekdays Mon–Fri, 16:00–18:00 Nepal time. Link: https://calendar.google.com/calendar/appointments/schedules/AcZssZ0hvY5laaGGDCFxpCiXZ5PCZAVKZrecy9daz5kYgS1cxyQucnqoONQH_Nt3cnHX0G1b9QLY6dh1 (set in `src/data/profile.yaml` → `booking`).
- CV download: `public/documents/Prem-Gaire-CV.pdf`, exported from the Google Doc "Prem Gaire - CV (Public)" in Drive (05_Professional). When the CV changes, edit that Doc, then re-export the PDF.

## Delivery

- In person preferred (Chitwan and across Nepal).
- Online sessions available on request, paid only.

## Teaching

Courses (a loose list of subjects taught, not an official transcript):
- Entrepreneurship and Innovation (BBA, MBA)
- Fundamentals of Entrepreneurship (BHM)
- Operations Management
- Business and Society
- Business Environment in Nepal
- International Business
- Society and Politics

Do not state a course count on the site.

## Research status (public)

- Published: MVP startup simulation (Lumbini Journal of Business and Economics, 2026); business incubators review (BIC Journal of Management, 2025); Chitwan business environment (BIC Journal of Management, 2026, see below).
- "Exploring the Business Environment of Chitwan Amid Global Shocks: Lived Experiences of Industrialists": published 29 December 2026 in BIC Journal of Management, Vol. 3, No. 2 (Conference Special Issue), pp. 312–328. Authors: Prem Nath Gaire, Min Prasad Dawadi and Sujit Kumar Libi. DOI 10.3126/bicjom.v3i2.104313.
- In preparation: "Mapping Startup Opportunities and Challenges in Chitwan: An Industry–Academia–Government Perspective"
- Presented (concept paper, not published): "Policy Mimicry without Capability? Benchmarking Nepal's Entrepreneurship Promotion against the Global Evidence Base", 2nd BIC International Conference (BICIC-ASDAIIGC-2026), Boston International College, Bharatpur, 27–28 November 2026 (certificate of presentation, supplied by Prem).
- Ongoing funded project: ICT integration in business-school classrooms in Chitwan (co-investigator).

## BHM textbook site (bhm.premgaire.com.np)

- Prem's BHM textbook, "Fundamentals of Entrepreneurship: A Hospitality and Tourism Perspective" (Pokhara University BHM MGT 312), is published on the web at https://bhm.premgaire.com.np (repository premgaire/BHM-Entrepreneurship, deployed on Cloudflare). It is no longer a "keep off" item: premgaire.com.np may link to it and show it for download.
- Downloads: the whole book is NOT offered as a single download, on the BHM site or here. Material is offered chapter by chapter (notes, slides, case briefs, past-question solutions) plus course files.
- The site's own address is https://bhm.premgaire.com.np (canonical links, sitemap and robots.txt; fixed 14 Dec 2026, previously bhm-entrepreneurship.pages.dev).
- AdSense: same publisher ID (ca-pub-2456507055874040), script on every page, its own ads.txt and privacy page. This is the site meant for ads; it is covered by the premgaire.com.np approval in AdSense.

## BizLab (biz.premgaire.com.np)

- BizLab is Prem's free site for BBA and MBA business courses: course pages, Nepali business cases and interactive tools (SimLab, CaseDeck, PitchReady, 7-Day SME Reset and others). Address https://biz.premgaire.com.np (repository premgaire/BizLab, deployed on Cloudflare).
- premgaire.com.np links to BizLab and to the BHM textbook site from the home page ("Free learning sites"), the Teaching page and the footer (list in `src/data/profile.yaml` → `learningSites`). Both sites link back to premgaire.com.np.
- `/resources/` (menu: Teaching → Free resources) is the hub for both learning sites: editorial prose, the three entrepreneurship textbooks as whole books (`src/data/profile.yaml` → `textbooks`, also on the Teaching page; never link single chapters), and grouped links in `src/data/resources.yaml`. Every link was checked against the live BizLab and BHM sitemaps on 30 Dec 2026. Do not link BizLab course pages marked `status: skeleton` (they are noindex).
- Insights stay on their own site: BizLab keeps its classroom-data article ("Beyond Lassi") and the Impact page; premgaire.com.np links to them through an article's optional `related` list rather than copying them (no duplicate content, no redirects needed).
- The MVP startup simulation paper links to BizLab's SimLab as a related online simulation. SimLab is not presented as the simulation the paper studied (that was a physical classroom simulation).

## Keep off the site until Prem says otherwise

- ESP and Startup Enterprise Loan status review, Everest/mountain tourism manuscript, homestay paper
- The November 2026 startup-loan op-ed and the ten-article op-ed collection (not yet published in print)
- The 25 Nov 2022 working-paper presentation (no title, not published): removed from the site
- Referees, personal phone, personal email, home ward address, government ID details
- Testimonials until real, permitted quotes exist
- Photos in which children can be identified, unless the organiser has given written permission
- Prem's personal Gmail address (it exists behind the booking page; never print it on the site)

## Education (verified against the La Trobe academic record, 11 Dec 2026)

- Master of Management (Entrepreneurship and Innovation), La Trobe University, Nov 2015 – Jul 2017 (completed 8 Jul 2017; degree conferred 16 May 2019). 16 graded coursework subjects: 9 A, 6 B, 1 C; average mark 78.4% (78.375). 240 credit points; AQF Level 9.
- Do NOT write "Second Class Honours" or "Division A". The transcript's honours classes apply only to an Honours Year; this is a coursework master's with letter grades (A = 80–100%, B = 70–79%).
- BBA, Boston International College (Pokhara University), 2010 – 2014: GPA 3.61/4.0

## Privacy

- Site uses Google Tag Manager (GTM-P59FWP2H) and Google Analytics 4. Working: Prem confirmed on 12 Dec 2026 that a visit to the live site shows in the GA4 Realtime report.
- Advertising: Google AdSense, publisher ID ca-pub-2456507055874040 (decided by Prem 14 Dec 2026; replaces the earlier "no advertising on this site" decision). Script on every page of the live site (`adsenseClient` in `src/data/profile.yaml`); `public/ads.txt` contains `google.com, pub-2456507055874040, DIRECT, f08c47fec0942fa0`. Ads run in full until Google approves the site; after approval Prem will ask for ads to be disabled on this site. Privacy page has an "Advertising" section.
  - Temporary, per Prem (30 Dec 2026): ads stay on premgaire.com.np only until AdSense approves the main domain, expected around late January 2027. Review then; the longer-term rule is that the services site is ad-free. Do not remove the AdSense code now.
- Privacy page shows a "Last updated" date; update it whenever the notice changes.

## Change log

- 2026-12-30 (textbooks and certificates, Claude Code): Teaching and /resources/ now list the three entrepreneurship textbooks as whole books (MBA Entrepreneurship and BBA Entrepreneurship on BizLab, BHM Entrepreneurship (MGT 312) on bhm.premgaire.com.np; URLs checked against the live sitemaps); all single-chapter links removed from /resources/. Added from certificates supplied by Prem: International FDP on Ethical AI-Augmented Research Writing (School of Business, MIT-WPU, trainer Dr. Archana Singh, 19 Sep 2026); concept-paper presentation at the 2nd BIC International Conference, 27–28 Nov 2026 (Teaching talks and About → International engagements); the Sep 2024 business-simulation training is now named "One-Day Workshop on Business Simulation (MonsoonSIM)", YEF Chitwan, CMT Hotel, Bharatpur (previously listed as a CAI–Young Entrepreneurs Forum training). Workshops given: AFU Business Incubation Bootcamp III (third cohort), Day 2 session on 19 Dec 2026; SOS Children's Villages Nepal IGA Program workshop for SMEs, 21 Jun 2026, with its Nepali title and topics. The May 2025 AFU bootcamp entry is unchanged (its cohort number was not supplied). BBA thesis abstract added from the text Prem supplied, with language, punctuation and spelling corrected at his request (facts, figures and sources unchanged); shown in the abstract box on the Publications page.
- 2026-12-30 (articles, Claude Code): Published three Insight articles approved by Prem (text unchanged from `BizLab/_held/root-articles/`), all dated 30 Dec 2026, with times set so the Insights list shows the latest research first: "When Global Shocks Hit Chitwan, Domestic Policy Made Them Worse" (top, 19:12 Nepal time), "Selling an MVP on Campus" (19:11) and "More Than 10,000 Incubators Worldwide" (19:10). Per Prem, their web addresses carry no date: /insights/chitwan-business-environment-global-shocks/, /insights/mvp-physical-startup-simulation/ and /insights/business-incubators-lessons-for-nepal/. In the MVP article the link text "Beyond Lassi" now gives the article's full title (Prem's edit). Each article's "Related free resources" links moved into its `related` field (shown under that heading). All three added to `/resources/` under "Research and insights". "Beyond Lassi" stays on BizLab, so the MVP article keeps its BizLab link. All links checked (HTTP 200). The three matching draft outlines (Chitwan, MVP, incubators) were removed as superseded; the three outlines on BIC Startups, UGC ESP and industry–academia links remain.
- 2026-12-30 (menu and thin content, Claude Code): Main menu reduced to Services, About, Entrepreneurship, Teaching ▾ (Teaching overview, Free resources, BHM Entrepreneurship ↗, MBA Entrepreneurship ↗, BBA Entrepreneurship ↗), Research ▾ (Research overview, Publications, Insights), Contact; dropdowns are `<details>` (hover or click on desktop, accordion on phones, Escape closes). The two BizLab course URLs were checked against the live BizLab sitemap. Publications: the MVP simulation and incubator review papers now have full author names, publication dates, exact abstracts and keywords (from Crossref and the NepJOL article pages), so their abstract boxes and ScholarlyArticle data match the Chitwan paper; the 2014 BBA thesis still needs an abstract (TODO comment in `src/data/publications.yaml`). Prose expanded on Teaching (philosophy, principles and approaches as cards, lead-ins, training grouped by area), Research (agenda as titled sub-blocks plus a "How I work" methods block), About (two biography paragraphs) and Services (descriptions). Voice and teaching details come from BizLab's teaching persona; research areas and methods from Prem's researcher persona (PhD Strategy 2027 doc, Step 1). Nothing new was added from that doc beyond research areas and methods: no unpublished manuscripts, scores, supervisors or application outcomes.
- 2026-12-30 (WEB-01, Claude Code): New `/resources/` page (menu: "Free resources" after Teaching) with about 690 words of prose on who BizLab and the BHM site are for and how students and teachers use them, 30 verified links, CollectionPage JSON-LD; in the sitemap. Op-eds "Effectual logic" and "How to revolutionise entrepreneurship" now have an "English summary" section marked TODO for Prem; their local pages are `noindex: true` and left out of the sitemap (the Insights list still links to Naya Patrika). Articles support optional `noindex` and `related` fields; the sitemap leaves out any article marked `noindex` or `draft`. Six `draft: true` article outlines (headings only) staged in `src/content/articles/2027-*.md`: Chitwan business environment (the 40% figures are participants' estimates), MVP simulation, incubator literature, five BIC Startups cohorts, UGC Nepal ESP, industry–academia links. BizLab Insights reviewed: nothing to move (see BizLab section). CONTENT-REVIEW item 13 added.
- 2026-12-30 (later, Claude Code): PDF CV re-exported from the Google Doc "Prem Gaire - CV (Public)" (updated by Prem today) and placed at `public/documents/Prem-Gaire-CV.pdf`. It now shows the Assistant Director (Academic Activities, Skills and Collaboration) role, the published Chitwan paper (pp. 312–328) and BIC Startups ending Oct 2024, which closes the PDF items left open in the entries below. The Doc lists the same three bullets for the new role as the website; its first bullet reads "Plans and organizes…" (Prem's own wording in the Doc), the website keeps the approved "Plans…". Home-page profile sentence reworded so the new role is its own sentence.

- 2026-12-30 (later, Claude Code): Correction from Prem: the Assistant Director, BIC Startups role ended on 15 Oct 2024, not Nov 2024. Period changed to "Nov 2019 – Oct 2024" in the roles list above and in `src/data/cv.yaml`. Year ranges such as "2019–2024" elsewhere on the site are unchanged, as Prem asked. Still open: the PDF CV still shows "Nov 2019 – Nov 2024" for this role; fix it in the Google Doc "Prem Gaire - CV (Public)" when re-exporting.

- 2026-12-30 (later, Claude Code): New role added from Prem's confirmed fact (BIC appointment letter, 1 April 2026): Assistant Director, Academic Activities, Skills and Collaboration, Apr 2026 – present, with the Lecturer role continuing. Added as the first experience entry in `src/data/cv.yaml` (three approved bullets), in the first paragraph of the home-page profile (`profile.yaml` intro), and one sentence each in the About biography and the short bio. `jobTitle` stays "Lecturer" (it is a single string used in the page title, hero caption, footer and structured data). Temporary AdSense note recorded under Privacy. Still open: update the Google Doc "Prem Gaire - CV (Public)" with this role and the published Chitwan paper, then re-export the PDF; review AdSense on premgaire.com.np around late January 2027.

- 2026-12-30 (Claude Code): Chitwan business-environment paper published (BIC Journal of Management 3(2), 312–328, DOI 10.3126/bicjom.v3i2.104313). Moved from "Under review" (ongoing) to completed and published on /research/; added to publications.yaml (featured on the home page) with abstract, keywords, APA 7th citation and ScholarlyArticle structured data; new "Peer-reviewed journal articles" section on the About (CV) page. Still open: the PDF CV (`public/documents/Prem-Gaire-CV.pdf`) still lists this paper under "Work in progress (under review)"; update the Google Doc "Prem Gaire - CV (Public)" and re-export the PDF.

- 2026-12-29 (Claude Code): Cross-links to the sister sites, following the December 2026 Search Console audit (BizLab repo, docs/gsc_seo_audit_2026-12.md, section 3). New "BizLab" section above. Home page and Teaching page get a "Free learning sites" section (BizLab and the BHM textbook), the footer links to both, and publications can now carry `related` links (MVP paper → SimLab). Still open: re-check in Search Console in late January 2027 whether the sister sites gain impressions from these links.

- 2026-12-14 (later, Claude Code): Full favicon set added to premgaire.com.np (favicon.ico 16/32/48, outlined SVG, 96/192/512 PNG, Apple touch icon, web manifest) because AdSense reported a missing site logo; same crimson "PG" mark as before.
- 2026-12-14 (later, Claude Code): BHM textbook is published at bhm.premgaire.com.np, so it is removed from "Keep off the site" and recorded in a new "BHM textbook site" section (no single full-book download). BHM site address fixed to bhm.premgaire.com.np in premgaire/BHM-Entrepreneurship. Still open: AdSense consent message (Prem doing it); AdSense review of premgaire.com.np; Prem to decide whether the seven chapter-notes PDFs on the BHM site, which together make up the full book, are acceptable.
- 2026-12-14 (Claude Code): Google AdSense added at Prem's request (script on every page, `public/ads.txt`, Advertising section and new date on the Privacy page; CLAUDE.md rule updated). Still open: in AdSense, add premgaire.com.np under Sites and request review; switch on Auto ads; publish a Google-certified consent message for EEA, UK and Switzerland (Privacy & messaging); after approval, disable ads on this site when Prem asks.
- 2026-12-12 (Claude Code): Google Analytics confirmed working (Prem saw his own mobile visit in GA4 Realtime). No open items remain from CONTENT-REVIEW.md or the set-up.
- 2026-12-12 (later, Claude Code): Prem reviewed the remaining CONTENT-REVIEW items (1, 2, 3, 5, 8, 10, 11, 12, S4, S5) and is happy with the site as it stands; all marked "kept as is". Still open: confirm a GA4 Google tag is set up and published inside GTM container GTM-P59FWP2H.
- 2026-12-12 (Claude Code): Prem confirmed that Cloudflare Email Routing for namaste@premgaire.com.np is set up; recorded here, in CONTENT-REVIEW.md and in DEPLOYMENT.md. The 11 Dec update is live (commit 7e93f95). Still open: CONTENT-REVIEW items 1, 2, 3, 5, 8, 10, 11, 12, S4, S5; GA4 tag inside GTM. The merged `site-update-2026-12-11` branch has been deleted by Prem.
- 2026-12-11 (Claude Code): Site updated to match this file. Services-first tagline, description, lead and menu order; home page reordered with a new "Track record" section (1,200+, ~600, 30+, 7+); 1,200+ and ~600 added to Services and Entrepreneurship; Industry Connect 2019–present (project, new CV entry, About, short bio, home intro, figure notes); delivery mode and 24-hour reply in services pricing and on Contact; booking button (Contact, Services, home) and booking paragraph on Privacy; Chitwan paper retitled and "Under review"; 2022 working-paper talk removed; courses list replaced and course counts removed; About h1 now shows the name; Privacy "Last updated", Photos line and "no user accounts or advertising"; CV PDF and five photos placed (demo-day photo kept as a spare); La Trobe line replaced, no "Honours". CONTENT-REVIEW items 4, 6, 7, 9, S1–S3 ticked. Still open: CONTENT-REVIEW items 1, 2, 3, 5, 8, 10, 11, 12, S4, S5; GA4 tag inside GTM; Email Routing for namaste@.
- 2026-12-11 (later): La Trobe result verified and honours label removed; public CV PDF and booking link supplied; six photos supplied (Liberty Workshop Mar 2024, credit Language of Liberty Institute; 2023 innovation session; BIC Startups seed-fund agreement; NYEF MoU; ICCD Hetauda Feb 2024; Demo Day desk photo as a spare). Photos of school students, family and ID documents in the Mac folder were deliberately not used.
- 2026-12-11: Services-first positioning restored; confirmed numbers added; reply time 24 h; delivery mode stated; booking slot added; Chitwan paper marked under review with new title; Industry Connect dated 2019–present; 2022 working-paper entry removed; duplicate "Biography" heading fixed; privacy last-updated date added; CV download and photos added when files are supplied.
