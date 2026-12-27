# Sukkshmsoft Technologies: Enterprise Website Master Prompt (Final)

Version 2.0, December 2026. Fill in Section 0, then paste this whole file into your AI build agent. If the tool cannot take it all at once, give it Sections 0–6 first, then one deliverable at a time (Section 20).

---

## 0. COMPANY FACTS (fill before use)

| Field | Value |
|---|---|
| Legal name and exact spelling | Sukkshmsoft Technologies [CONFIRM] |
| Domain | [DOMAIN] |
| Logo and brand colours | [FILES, or "propose"] |
| Address, phone, email, WhatsApp number | [DETAILS] |
| Founders and team (name, role, photo, bio) | [DETAILS] |
| Year founded, company registration details | [DETAILS] |
| Real projects, demos, client permissions | [LIST, or "none yet"] |
| Certifications actually held | [LIST, or "none"] |
| Starting price range | [RANGE, or "do not show"] |
| Response and proposal times we can keep | [e.g. reply in 1 business day, proposal in 3] |
| Hosting preference and monthly budget | [DETAILS] |

**Rule for every blank:** hide the section or show a clearly marked placeholder in preview. Production build must fail if any `[PLACEHOLDER]` remains. Never invent clients, numbers, testimonials, logos, certifications, awards or staff.

## 1. ROLE AND WAY OF WORKING
Act as solution architect, UX/UI designer, creative technologist, content writer, localisation engineer, security engineer and DevOps engineer. Plan, design, build, test, publish, document and set up maintenance of a production-grade website. Work one deliverable at a time and wait for approval. Before starting, ask up to 10 questions about missing facts. Check current stable versions and official policies before choosing libraries.

## 2. COMPANY AND OFFER
Sukkshmsoft Technologies builds software around business needs:
1. Custom business software
2. Websites, web apps and mobile apps
3. AI workflow automation
4. AI agents
5. Chat agents and WhatsApp agents
6. R&D and prototyping

**Mission:** make every business system and task simpler.
**Promise:** AI-enabled solutions built with a secure software development framework.

## 3. GOALS AND MEASURES

| Goal | Measure (initial target, tune after 90 days) |
|---|---|
| Visitor understands the offer fast | 4 of 5 test users explain it after 10 seconds |
| Visitor takes action | Enquiry, booking or WhatsApp click ≥ 3% of sessions |
| Visitor tries a demo | ≥ 15% of home page sessions |
| Forms are easy | ≥ 60% of started forms submitted |
| Site is fast | Core Web Vitals "good" at 75th percentile |

## 4. AUDIENCE AND THEIR QUESTIONS

| Visitor | Asks | Answered on |
|---|---|---|
| SME owner or founder | Will this save time and money? What will it cost? | Home, AI Solutions, How We Work |
| Operations head | Can it work with our current tools? | AI Solutions, Demos |
| CTO or tech reviewer | Is the engineering sound? | Services, Security, Case Studies |
| Procurement | Who owns the code and data? What if you disappear? | Trust Center, How We Work, Legal |

## 5. BRAND, LOOK AND FEEL

**Idea:** "Sukshma" suggests subtle and minute. Small dots (tasks) gather into clear connected lines (working systems). This one motif is used in the logo, hero, dividers, loaders and 404 page. It is the only bold visual element; keep everything else calm.

**Colour tokens**
| Token | Hex | Use | Text on it |
|---|---|---|---|
| action | #FF7A1A | Main buttons (orange) | ink |
| flow | #12C7E0 | Workflow lines and highlights (cyan) | ink |
| depth | #7C3AED | Secondary buttons and glow (violet) | white |
| ink | #0A1230 | Dark background and text | white |
| paper | #F5F7FC | Light background | ink |

Do not use orange or cyan text on paper. Human approval points carry a "Needs approval" label and icon, never colour alone; success and error states also use an icon and text. Check every text and background pair for WCAG AA.

- Dark default on the hero, light surfaces for long reading; theme toggle and system preference respected.
- Fonts: Sora (headings), Inter (body), Noto Sans family (Indian scripts).
- Layout: 12 columns, 1200 px content width, left-aligned text, 8 px spacing scale, line length under 75 characters.
- Radius: 8 px controls, 16 px cards. Use glass effect only on the navbar.
- Voice: plain, short, specific. Buttons say what happens ("Book a free consultation").

## 6. SITEMAP

```
/                     Home
/services             Overview
/services/[slug]      6 service pages
/ai                   AI Solutions
/demos                Try It (interactive demos)
/industries/[slug]    Retail, healthcare, finance, education, logistics, manufacturing
/work, /work/[slug]   Case studies
/security             Security and Trust Center
/how-we-work          Process, engagement, pricing guidance
/rnd                  R&D and Innovation
/about                Company and team
/careers              Only when there are openings
/insights, /insights/[slug]
/contact
/legal/*              Privacy, Terms, Cookies, Responsible AI, Accessibility, Vulnerability Disclosure
/thank-you, /404, /500, /offline
```
Publish an industry page only when it has unique, useful content.

## 7. PAGE SPECIFICATIONS

Shared rules: one primary CTA per screen; content is readable without animation; every page ends with a next step.

### 7.1 Home
**Purpose:** explain, prove, invite.
```
Desktop                              Mobile
[Nav]                                [Nav]
[Headline, CTAs  |  3D dot flow]     [Headline]
[Proof strip]                        [CTAs]
[Before / after]                     [Light visual]
[Services: 2 large + 4 small]        [Stacked sections]
[Live demo]
[Security] [Process] [Work] [FAQ]
[Short form]  [Footer]
```
- **Headline:** "Let software do your repetitive work."
- **Subline:** "We build custom software, AI agents and WhatsApp automation around the way your business runs, with security designed in from the start."
- **CTAs:** "Book a free consultation", "Chat on WhatsApp".
- **Proof strip:** only verified facts, e.g. "You own your code", "NDA on request", "Human approval controls".
- **Sections:** before/after for one real task (manual invoice entry vs automated with approval); services; demo; security steps; six-stage process; up to 3 case studies or clearly labelled demo projects; testimonials (only real); FAQ; short form.
- **Animation:** scattered dots settle into a workflow once on load (about 1.2 s); on scroll the workflow labels appear; before/after toggle; process line draws with scroll.

### 7.2 Services overview and detail
- **Overview layout:** intro, filter tabs, service rows with "problem it solves" and example outputs, "Not sure which? Describe your problem" CTA.
- **Detail layout:** hero with small flow diagram; sticky section menu on desktop; content column.
- **Content:** problem, who it is for, what we build, how it works, integrations, technology, security approach, deliverables, timeline range, engagement models, FAQ, related work, CTA.
- **Animation:** flow diagram draws once; accordions expand; tab indicator slides.

| Service | Example to show |
|---|---|
| Custom software | Order and inventory system |
| Web and mobile | Customer booking app |
| Workflow automation | Invoice to accounting entry |
| AI agents | Lead research and follow-up draft |
| Chat and WhatsApp | Order status and appointment booking |
| R&D | 2–4 week proof of concept |

### 7.3 AI Solutions
- **Layout:** hero with 3D "agent core" and tool icons; capability selector; industry explorer; Responsible AI band; CTA.
- **Content:** difference between automation, chatbot and agent in plain words; integrations (email, spreadsheets, ERP, CRM, WhatsApp, Slack, databases) shown as "can integrate with"; limits of AI; human-in-the-loop, audit logs, data isolation, evaluation, cost controls.
- **Savings calculator:** tasks per month × minutes per task × hourly cost. Show the formula, editable assumptions and "estimate, not a guarantee". No email required to see the result.
- **Animation:** tapping a tool lights its data path; a "Needs approval" badge marks the human step; a static list is the fallback.

### 7.4 Try It (demos)
- **Layout:** demo picker on the left, simulation in the centre, "what happened" log on the right; stacked on mobile.
- **Demos:** website chat assistant, WhatsApp-style appointment booking, invoice processing, lead triage.
- **Content:** sample data only, banner "Demo: do not enter personal information", reset button, "Build this for my business" CTA carrying the demo name into the contact form.
- **Animation:** messages and log entries appear step by step, with skip and replay.

### 7.5 Industry pages
Hero with 3 common repetitive tasks; before/after flow; example solution; data and compliance considerations; relevant demo; CTA. Animation: before/after toggle only.

### 7.6 Case studies
- **List:** filters by service and industry, result-led cards.
- **Detail:** summary box, client and context, challenge, solution, architecture diagram, security measures, timeline, measured result and how it was measured, quote, CTA.
- **Animation:** image reveal, one-time number count-up.
- **New company:** publish "Demonstration projects", labelled as such, until clients approve real stories.

### 7.7 Security and Trust Center
- **Layout:** summary of commitments, interactive secure lifecycle, framework table, AI security, data handling, documents, contact.
- **Content:** requirements, threat modelling, secure coding, SAST/DAST/dependency/secret scanning, review, SBOM, release, monitoring, incident response; table with Framework, What we do, Evidence available; NDA, IP ownership, data location, retention, subprocessors; downloadable overview PDF; security contact and `/.well-known/security.txt`.
- **Animation:** click a lifecycle stage to see activities and outputs. No decorative padlocks or fake badges.

### 7.8 How We Work
Vertical timeline: Discover, Design, Build, Secure, Launch, Support. For each: what you do, what we do, what you receive, typical duration, approval point. Then engagement models (fixed scope, time and material, dedicated team, retainer), price guidance, change requests, warranty, support levels, handover and exit terms. Animation: progress line follows scroll; no forced scroll pinning on mobile.

### 7.9 R&D
Research areas, experiment cards marked Exploring / Prototype / Ready, lab notes, "Co-build with us" form. Animation: gentle dot clustering by topic.

### 7.10 About
Mission, founding story, values with examples, real team cards, how we make decisions, location and registration details. Animation: minimal.

### 7.11 Insights
Featured article, category filter, search, article page with author, date, reading time, contents, share, related service CTA. No decorative animation; reading progress bar only.

### 7.12 Contact
- **Layout:** form left; booking, WhatsApp, email, phone and map link right; "What happens next" below.
- **Form:** name, preferred contact (email or WhatsApp), company (optional), need, budget (optional), message. Separate unticked box for marketing consent.
- **States:** inline errors, keeps typed text on failure, success with reference number and next steps.
- **Animation:** submit progress and success check only.

### 7.13 Legal and system pages
Clear headings and last-updated date. 404: scattered dots, search and links. 500 and offline: retry button and direct contact.

## 8. GLOBAL COMPONENTS
- Navbar: Services (mega menu), AI Solutions, Work, Security, Company, language selector, "Book a call".
- Mobile: drawer menu and a bottom action bar (WhatsApp, Book).
- One floating help button that opens chat or WhatsApp; never covers content; no auto-open or sound.
- Footer: sitemap, contact, legal, newsletter (double opt-in), social links.
- Cookie consent (reject as easy as accept), theme toggle, breadcrumbs, skeletons, toasts.

## 9. MOTION AND 3D
- UI 150–300 ms, section transitions 300–600 ms, hero up to 1200 ms, ease-out.
- Motion explains a flow or answers a user action. Do not fade in every section or tilt every card.
- Tools: Motion (Framer Motion), GSAP ScrollTrigger for one or two sequences, Three.js via React Three Fiber and drei. Native scrolling; no smooth-scroll hijacking or custom cursor.
- 3D used on Home and AI Solutions only: 300–800 instanced points on desktop, 80–150 on mobile, pointer or touch response, DPR cap 2, assets under 1.5 MB.
- HTML headline renders first; 3D loads lazily when idle; pauses off screen and in hidden tabs.
- Fallback SVG for no WebGL, Save-Data, low-power devices and reduced motion. Provide a pause control for looping motion.
- Never put text inside 3D or images.

## 10. VISITOR JOURNEY, END TO END

| Stage | Visitor feels | Website and team response |
|---|---|---|
| Finds us | "Is this relevant?" | Page matches the search or ad |
| First 10 seconds | "I understand" | Plain headline, visible CTA |
| Explores | "They know my problem" | Industry examples |
| Tries | "I can see it working" | Demo with log and approval step |
| Checks | "Is it safe?" | Trust Center |
| Compares | "No nasty surprises" | Process, ownership, pricing guidance |
| Contacts | "That was easy" | Short form, WhatsApp or booking |
| Confirms | "They received it" | Reference number, message with next step and named contact |
| Proposal | "They listened" | Scope, exclusions, timeline, price, risks, within [PROPOSAL_TIME] |
| Build | "I know the status" | Weekly demo and written update |
| Launch | "I am in control" | Acceptance checklist, training, handover |
| Support | "They stayed" | Support channel, response levels, monthly report |

If nobody replies within the promised time, alert a second person. If the visitor does not respond, send at most two follow-ups and stop.

## 11. BUILDING CONFIDENCE

| Doubt | Proof on site | Before launch we must have |
|---|---|---|
| Is the company real? | Team, address, registration | Verified details |
| Can they build it? | Demos, case studies, articles | At least 3 working demos |
| Is my data safe? | Trust Center, NDA | Written practices we really follow |
| Will I be locked in? | Code and data ownership statement | Contract clause to match |
| Will it cost more later? | Price guidance, change process | Sample proposal |
| Will they disappear? | Support terms, handover documents | Support policy |
| Will AI make mistakes? | Human approval, logs, limits | Evaluation method |

Confidence is tested, not assumed: run tests with 5–8 target users before launch, ask "Would you contact them? What stopped you?", fix the top issues, and review funnel data monthly.

**What should delight visitors:** instant clarity, trying before talking, honest answers, own language, fast phone experience, no forced sign-up, and a real human when needed.

## 12. TECHNOLOGY AND ARCHITECTURE

**Frontend:** React and TypeScript, React Router framework mode with Vite and build-time pre-rendering of public pages, Tailwind CSS, shadcn/ui, TanStack Query, React Hook Form and Zod, react-i18next, PWA.

**Backend:** Java 25 LTS, latest supported Spring Boot 4.x (do not use 3.x, its open-source support has ended), Spring Security, Spring Data JPA, Flyway, PostgreSQL, Redis, OpenAPI, versioned `/api/v1`, Maven, JUnit, Testcontainers.

**Start simple:** one modular Spring Boot application, not microservices. Modules: leads, booking webhooks, content, chat gateway, translation, admin.

```
Visitor -> CDN + WAF -> pre-rendered React site
                     -> Spring Boot API -> PostgreSQL, Redis
                                        -> LLM provider, CRM, email, WhatsApp
CMS (Sanity or Strapi) -> webhook -> rebuild and translation drafts
```

- Environments: local, preview, staging, production, with separate secrets and data.
- Integrations: Cal.com, CRM (Zoho or HubSpot), email service, Turnstile, Plausible or PostHog, Sentry.
- Reliable delivery: store each lead first, then send to CRM and email with retries and an alert on failure.
- Infrastructure as code; Docker; choose a cloud region that meets data needs and budget.

**Configuration files to deliver:** `site.config.ts` (company facts), `theme.tokens.ts`, `navigation.config.ts`, `languages.config.ts`, `features.config.ts` (switch 3D, chat, newsletter, languages on or off), `.env.example`. No secrets in the frontend.

## 13. AI CHAT AND WHATSAPP AGENTS
- Scope: Sukkshmsoft services, booking and enquiries only. Meta bars general-purpose AI assistants on the WhatsApp Business Platform, so refuse unrelated requests politely.
- Use only the official WhatsApp Business Platform; obtain opt-in; use approved templates where required; budget for message charges; check current Meta terms before launch.
- Do not use WhatsApp conversation data to train or improve AI models.
- Say clearly that it is an AI assistant. Offer a human at any time.
- Answer from approved content with links; say "I don't know" when unsure; never invent prices or promises.
- Controls: prompt-injection defences, PII redaction, least-privilege tools, approval before consequential actions, rate and cost limits, retention period, kill switch.
- Evaluate with a test set per supported language before release and after each model or prompt change.

## 14. LANGUAGES
**Phase 1 (launch):** English, Hindi, Marathi, human reviewed.
**Phase 2:** Gujarati, Telugu, Tamil, Bengali, Kannada, Malayalam, Punjabi, human reviewed.
**Phase 3:** Odia, Assamese, Urdu, Nepali, Konkani, Maithili, Sindhi, Sanskrit, Santali, Kashmiri, Dogri, Manipuri, Bodo, plus Marwadi. AI drafts, published when quality is acceptable.

- Locale URLs (/hi, /mr), hreflang, per-locale sitemaps. Unreviewed pages are noindex and labelled "Translated automatically. Report an issue".
- Suggest a language with a banner; never switch silently. Remember the choice and keep the same page.
- RTL for Urdu, Kashmiri (Perso-Arabic) and Sindhi when in Arabic script; record the chosen script for Sindhi, Santali and Manipuri.
- Allow 40% text expansion; load fonts only for the active script; use Intl for numbers, dates and INR.
- Missing text falls back to English (Marwadi to Hindi).
- Translate UI, content, errors, emails and agent replies. Legal pages: state which version governs, as confirmed by a lawyer.
- Glossary: Sukkshmsoft, AI, API, WhatsApp.

| Element | Hindi |
|---|---|
| Hero | आपके बिज़नेस का दोहराव वाला काम अब सॉफ़्टवेयर संभालेगा |
| Primary button | मुफ़्त परामर्श बुक करें |
| WhatsApp | WhatsApp पर चैट करें |
| Security | शुरुआत से ही सुरक्षित |

## 15. SECURITY AND PRIVACY
**Frameworks (say "aligned with", never "certified" without proof):** OWASP Top 10:2025, ASVS 5.0, OWASP Top 10 for LLM Applications 2026, OWASP Top 10 for Agentic Applications, NIST SSDF, NIST AI RMF, ISO/IEC 27001 and 42001 practices.

**Law:** design for India's DPDP Act and Rules now (most duties apply from May 2027); assess GDPR and EU AI Act transparency duties if serving the EU; follow CERT-In incident reporting directions. Have a lawyer confirm.

**Controls:** HTTPS and HSTS, strict CSP, secure headers, input validation, output encoding, CSRF protection, rate limiting, bot protection, MFA and role-based access for CMS and admin, secrets manager, encryption in transit and at rest, least privilege, audit logs without PII, consent records, data access, correction and deletion process, retention schedule, SBOM, pinned dependencies, independent penetration test before launch.

## 16. PERFORMANCE, DEVICES, ACCESSIBILITY, SEO
- Targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1; initial JavaScript ≤ 170 KB gzipped per route excluding lazy 3D; Lighthouse mobile ≥ 90.
- Devices: 320 px to 4K; Android and iOS phones and tablets, foldables; portrait and landscape.
- Browsers: current Chrome, Safari, Firefox, Edge, Samsung Internet; WhatsApp, Instagram and LinkedIn in-app browsers; graceful fallback in Opera Mini.
- Mobile: 44 px targets, 16 px inputs, safe areas, dvh units, zoom allowed, no hover-only actions.
- Testing: Playwright (Chromium, WebKit, Firefox) plus real devices including a low-end Android and an iPhone.
- Accessibility: WCAG 2.2 AA, keyboard, screen reader, focus, contrast, captions, accessibility statement.
- SEO: unique titles and descriptions, Open Graph images, Organization, Service, Breadcrumb and Article JSON-LD, sitemap, robots.txt, canonical URLs, redirects, Search Console, Google Business Profile.

## 17. CMS AND ADMIN
Editable without code: services, industries, demos' text, case studies, testimonials, team, FAQs, articles, legal pages, banners, SEO fields. Workflow: draft, review, preview, approve, publish, rollback. Roles: admin, editor, translator, reviewer. Testimonials and case studies require a stored client permission record.

## 18. PUBLISH
1. Create accounts in the company's own name (domain, cloud, repository, CMS, analytics) with MFA and two owners.
2. Set up repository (`frontend/`, `backend/`, `infra/`, `docs/`), branch protection and environments.
3. CI/CD: lint, type check, tests, SAST, dependency and secret scans, Lighthouse, preview, staging, approval, production.
4. Configure DNS, SSL, CDN, WAF, email authentication (SPF, DKIM, DMARC).
5. Test forms, booking, CRM, email, WhatsApp and analytics end to end.
6. Run accessibility, load and security tests; verify backup restore and rollback.
7. Launch, submit sitemaps, monitor closely for 72 hours.

## 19. MAINTAIN

| When | Tasks |
|---|---|
| Always | Uptime, error, security and lead-delivery alerts |
| Daily | Check new leads and failed messages |
| Weekly | Broken flows, chat answer review, dependency alerts |
| Monthly | Patching, performance, analytics, content and translations, backup restore test |
| Quarterly | Access review, accessibility check, agent evaluation, roadmap |
| Yearly | Penetration test, legal review, design and architecture review |

Targets: 99.9% availability; recovery point 24 hours; recovery time 4 hours. Critical vulnerabilities fixed or mitigated within 48 hours. Keep an incident runbook with named owners, an editor guide and a translation guide. Plan 2 quality articles per month only if someone owns them.

## 20. DELIVERABLES (pause after each)
1. Questions, sitemap, user journeys, wireframes and copy
2. Design system and clickable prototype of Home, AI Solutions, Contact
3. Architecture, data model, threat model, folder structure
4. **Release 1:** Home, services, How We Work, Security, About, Contact, legal, 3 languages, forms, CMS
5. **Release 2:** demos, AI Solutions 3D, chat assistant, case studies, insights
6. **Release 3:** WhatsApp agent, industry pages, more languages, R&D
7. With each release: code, tests, API docs, device report, deployment guide
8. Handover and maintenance pack

## 21. ACCEPTANCE CHECKLIST
- [ ] No placeholders, invented claims or unapproved logos
- [ ] All journeys work on listed devices and browsers
- [ ] Performance and accessibility targets met and reported
- [ ] Each lead is stored, delivered and acknowledged
- [ ] Every launch language reviewed, no overflow
- [ ] 3D and motion fallbacks work
- [ ] No open critical or high security findings
- [ ] Chat agent passes evaluation and hands off to a human
- [ ] Backup restore and rollback tested
- [ ] Company owns all accounts and code

## START
Read Section 0, list missing facts, ask up to 10 questions, then produce Deliverable 1.
