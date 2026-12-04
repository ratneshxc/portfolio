# Feature Specification: Multilingual Portfolio

**Feature Branch**: Unassigned

**Created**: 2026-11-28

**Status**: Draft

**Input**: The supplied `portfolio-agent-brief.md`, its referenced companion `portfolio-spec.md`, and the ratified portfolio constitution.

## Clarifications

### Session 2026-11-28

- Q: Should the public GitHub repository be treated as a recruiter entry point? → A: Yes. Recruiters may arrive from the GitHub profile, so verify that journey and review the public repository before sharing the profile link.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Assess candidate fit (Priority: P1)

A recruiter arriving from the CV can quickly identify Ratneshwar Pal, assess his experience, and take the next step.

**Why this priority** — This is the main purpose of linking the portfolio from the CV.

**Independent Test** — Open a CV referral link on a phone and find the role, experience, and primary actions.

**Acceptance Scenarios**

1. **Given** a first visit on a 360 × 640 viewport, **when** the homepage opens, **then** the hero shows the name, role, location, availability, value statement, and primary actions without scrolling.
2. **Given** a visitor browsing the CV sections, **when** they scroll or follow a section link, **then** the sticky navigation indicates the current section and the header leaves the destination heading visible.
3. **Given** a visitor anywhere on the portfolio, **when** they choose to download the CV, open GitHub, or reach contact details, **then** each destination takes at most two interactions.

### User Story 2 - Read and share the portfolio in a preferred language (Priority: P1)

A recruiter can choose English, French, or Arabic and share the current section in that language.

**Why this priority** — Language access, including Arabic right-to-left reading, is a launch requirement.

**Independent Test** — At the Experience section, switch English → Arabic → French, then open a copied Arabic section link in another session.

**Acceptance Scenarios**

1. **Given** a visitor with no saved preference at the root URL, **when** their browser prefers a supported language, **then** the corresponding localized site opens. Unsupported preferences fall back to English.
2. **Given** a visitor viewing Experience, **when** they change language with the keyboard, **then** the page updates without a full reload, retains focus and section context, announces the change, and updates the shareable address.
3. **Given** an explicit Arabic Experience link, **when** it opens with any saved preference, **then** it opens in Arabic at Experience with mirrored layout and readable mixed-direction text.

### User Story 3 - Verify work and take action (Priority: P1)

A hiring manager arriving from either the portfolio or the shared GitHub profile can inspect accomplishments, view public code, download a CV, and reach the owner.

**Why this priority** — Reviewers need credible evidence and a clear way to follow up.

**Independent Test** — Start at the shared GitHub profile while signed out. Find the portfolio repository, open the site from its README, inspect a proprietary project, follow the source link back, download the CV, and open the email contact action.

**Acceptance Scenarios**

1. **Given** a proprietary project, **when** a reviewer opens its section, **then** the description, verified outcomes, and technologies are visible with a confidentiality note and no unauthorized source or demo links.
2. **Given** a localized CV PDF is available, **when** a visitor selects Download CV, **then** they receive that PDF. When only the English CV is available, the English PDF is offered and identified as such.
3. **Given** verified public links are configured, **when** a reviewer selects the GitHub profile, site source, or LinkedIn action, **then** the corresponding verified destination opens. The email action opens a new message.
4. **Given** a signed-out recruiter on the shared GitHub profile, **when** they open the public portfolio repository, **then** its description and README introduction explain what the project demonstrates, and the live site and a representative screenshot are visible near the top of the README.
5. **Given** a technical reviewer on the repository landing page, **when** they follow the README links, **then** they can find the architecture overview, reproduce setup and verification from a clean checkout, and inspect the latest public quality check results.

### User Story 4 - Maintain accurate CV content (Priority: P1)

The owner can update portfolio facts and translations without editing page presentation.

**Why this priority** — The CV and site must remain consistent as experience and achievements change.

**Independent Test** — Update an experience fact and a localized description, preview all three languages, and try to publish invalid content.

**Acceptance Scenarios**

1. **Given** a valid change to an experience record, **when** the owner previews the site, **then** all locales reflect the updated fact and use their own descriptions.
2. **Given** invalid content, a missing required translation, or an unresolved release placeholder, **when** release validation runs, **then** it identifies the affected item and prevents publication.
3. **Given** the owner is updating the CV and site, **when** they follow the maintenance documentation, **then** they can verify the downloadable files, public links, and localized content against the supplied CV.

### User Story 5 - Read comfortably and print a copy (Priority: P2)

A visitor can choose a theme, follow their device preference, or print a readable copy of the portfolio.

**Why this priority** — Recruiters view and share candidate information across devices and formats.

**Independent Test** — Change theme, reload, change the device theme in System mode, and open print preview.

**Acceptance Scenarios**

1. **Given** a saved light or dark theme, **when** the visitor returns, **then** the selected theme appears from first paint and persists across language changes.
2. **Given** System mode, **when** the device theme changes, **then** the site follows it. Reduced-motion preferences suppress smooth scrolling and transitions.
3. **Given** a visitor opens print preview, **when** it renders, **then** the CV content is readable in a light presentation, navigation and switchers are hidden, and link URLs are visible.

### User Story 6 - Discover and share a localized profile (Priority: P2)

Recruiters and search engines can open a localized portfolio link with a preview that matches its language.

**Why this priority** — Shared links and search results are entry points to the portfolio.

**Independent Test** — Inspect a share preview and follow a localized URL and an invalid URL for each launch language.

**Acceptance Scenarios**

1. **Given** a localized URL, **when** a crawler or social preview service reads it, **then** it receives localized page content, title, description, preview image, and links to alternate languages.
2. **Given** an invalid path under a supported locale, **when** a visitor opens it, **then** a localized recovery page provides a working link to the portfolio home.

### User Story 7 - Measure CV referrals privately (Priority: P3)

The owner can optionally measure portfolio visits from the CV and use of its primary actions.

**Why this priority** — Referral counts can inform updates to the CV and portfolio.

**Independent Test** — Visit the CV link and exercise the measured actions with analytics disabled, then repeat with analytics explicitly enabled.

**Acceptance Scenarios**

1. **Given** the default configuration, **when** visitors open the site or use its actions, **then** no analytics data is sent and no tracking cookies are set.
2. **Given** cookieless analytics is enabled, **when** a CV referral visit, locale selection, CV download, or outbound GitHub or LinkedIn click occurs, **then** only the configured event is recorded without contact details or other personal data.
3. **Given** PostHog is configured, **when** a visitor opens the site, **then** event tracking starts automatically. Masked replay starts only by explicit opt-in. Withdrawing replay permission stops replay while event tracking continues.

### Edge Cases

- An explicit supported language in a URL takes precedence over preferences. An unsupported language falls back to English and preserves a valid section link. If automatic language selection is unavailable, the entry page offers links to all three languages.
- If saved preferences cannot be read or written, locale and theme controls still work for the current visit.
- If a localized PDF is absent, offer the verified English PDF. If that file is also absent, preview builds show an unavailable state without a broken download, and release validation blocks publication.
- If GitHub URLs or other required inputs are missing during development, preview builds identify them as pending without emitting fabricated links. Optional media and unsupported credentials can be omitted.
- If optional analytics is unavailable, navigation, CV downloads, and contact actions still work.
- If a page or section fails to display, show a localized recovery message and a route back to the portfolio.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001** — Present the profile as a single page in this order: Hero, Impact Highlights, About, Experience, Selected Work, Skills, Education, Contact, and Footer. Show verified impact metrics. Group skills and show work history as a timeline.
- **FR-002** — Put Download CV, Contact, and View GitHub in the hero. Provide a sticky section navigator with active and keyboard focus states, a mobile menu with focus restoration, and a skip-to-content link as the first keyboard stop.
- **FR-003** — Offer English, French, and Arabic under shareable localized addresses. At the root, use the saved locale, then a supported browser preference, then English. Show native-language names in the header switcher at every supported width.
- **FR-004** — On language changes, update page language, reading direction, address, and metadata while retaining scroll position and focus. Announce the changed language. Localize visible text, accessibility labels, dates, numbers, lists, and plurals while preserving proper names and verified facts.
- **FR-005** — Use a mirrored Arabic layout and preserve the reading order of embedded emails, URLs, phone numbers, and LTR terms. Apply the same functionality and content coverage in all three languages.
- **FR-006** — Serve owner-supplied CV PDFs with predictable language-specific names and a clearly indicated English fallback. Provide a stable public HTTPS portfolio URL with `?ref=cv` for the CV and a QR asset for that link.
- **FR-007** — Place the verified GitHub profile link in the hero, footer, and Contact. Include a clearly labeled portfolio source link in the footer. Selected Work cards must show approved facts, technologies, and impact, with a confidentiality note for proprietary work. Publish project links or screenshots only when supplied and authorized.
- **FR-008** — Show verified email and LinkedIn actions, GitHub, and city-level location. Phone visibility is configurable and defaults to the CV setting. The initial release uses direct contact actions. A later enabled form requires input validation, spam controls, confirmation and error states, and no logging of personal messages.
- **FR-009** — Offer light, dark, and system modes with System as the default. Apply the resolved theme before first paint, remember explicit choices, and follow device changes in System mode. Use a shared Editorial layout with the brief's dark palette.
- **FR-010** — Provide a print layout with a light palette, readable CV content, visible destination URLs, and suppressed navigation and switchers.
- **FR-011** — Serve indexable content per locale with localized titles, descriptions and social previews, canonical and alternate links, a sitemap, crawler directives, profile structured data, and site icons. Provide localized missing-page and failure recovery.
- **FR-012** — Disable analytics by default. Keep basic analytics cookieless and limited to locale choice, CV download, GitHub and LinkedIn outbound click, and CV referral. When PostHog is configured, automatically send an initial pageview and the supported events with approximate IP-derived location and browser and device properties. Require explicit consent for masked replay and let visitors stop replay.
- **FR-013** — Keep verified facts and localized descriptions independently editable. Validate content and translation completeness before publishing. Report pending inputs in previews, block release builds with unresolved placeholders, and identify unreviewed French or Arabic drafts in the maintenance documentation.
- **FR-014** — Publish the portfolio source with a README covering the live site, setup, locale and theme screenshots, and contribution guidance. Document how to add or update experience, projects, and languages in under five steps per workflow and how to keep CV links and downloads aligned.
- **FR-015** — Meet WCAG 2.2 AA in every launch language and both resolved themes. Support keyboard operation, visible focus, screen reader navigation, reduced motion, and forced colors. Buttons and switchers must have at least 44 × 44 px targets.
- **FR-016** — Make the repository identifiable from the shared public GitHub profile by name and description. Lead the README with the project's purpose, its main engineering features, a working live link, and a representative screenshot. Link to the architecture overview, setup and verification instructions, and current public check results.
- **FR-017** — Before the GitHub profile link is shared with recruiters, verify the public profile → repository → live site journey while signed out. Review the public files, history, and bundled assets for secrets, confidential employer material, and personal information beyond the approved public CV and contact details. Resolve broken public links, stale placeholder copy, and misleading status claims before sharing.

### Key Entities

- **Candidate profile** — Verified identity, role, location, availability, summary, metrics, and public contact preferences.
- **CV record** — An experience, project, skill group, or education entry with shared facts and localized descriptions. Project records carry their publication and confidentiality status.
- **Locale** — A language, native label, reading direction, localized content, metadata, and associated CV file availability.
- **Visitor preferences** — Selected locale and theme mode, with safe defaults when a preference is unavailable.
- **Referral event** — An allowed anonymous event used only when optional analytics is enabled.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001** — In a timed review, a recruiter can identify the candidate's role and assess initial fit within two minutes. From any section the CV, GitHub, and Contact are each at most two interactions away.
- **SC-002** — All three launch languages pass the same navigation, locale switching, theme persistence, contact, and CV download scenarios in light and dark. Arabic preserves readable mixed-direction text in both themes.
- **SC-003** — No page-level horizontal scrolling at 320, 375, 768, 1024, 1440, or 1920 px. Verify critical journeys in the latest two releases of supported Chrome, Edge, Firefox, and Safari where available on desktop and mobile.
- **SC-004** — All localized pages pass WCAG 2.2 AA review, including a keyboard and screen reader walkthrough before release, with zero serious or critical automated accessibility findings.
- **SC-005** — On a mid-range mobile device over 4G, largest content renders in under 2.0 s, interaction latency is under 200 ms, and cumulative layout shift is below 0.05.
- **SC-006** — All three localized homepages have distinct previews, canonical URLs, and discoverable alternates. The printed CV referral URL and QR asset open the same working portfolio entry point.
- **SC-007** — Every published fact is traceable to the approved CV source. Release review finds zero unresolved placeholders and zero unauthorized project links.
- **SC-008** — In print preview at standard A4 size, the default English portfolio fits within two pages without clipped content. French and Arabic print with readable text and intact links.
- **SC-009** — In a signed-out walkthrough, a reviewer reaches the live portfolio from the shared GitHub profile in at most three clicks. The documented setup and verification steps succeed from a clean checkout, and all recruiter-facing README links and screenshots load without credentials.

## Assumptions

- Use the ratified English, French, and Arabic launch scope. The companion document's earlier locale suggestions are superseded by that scope.
- The brief supplies the verified CV facts. The owner supplies final PDF files, public GitHub URLs, the public site address, and any authorized media. CV PDFs are maintained separately and checked against the site before publishing.
- Proprietary work is shown through descriptions. Missing certifications and awards are omitted. Live GitHub statistics and a contact form are outside the initial release.
- The release is a public portfolio and source repository. Accounts, authentication, a database, a blog or CMS, chat widgets, and advertising are outside scope.
