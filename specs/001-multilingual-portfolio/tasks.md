---
description: "Implementation tasks for the multilingual portfolio"
---

# Tasks: Multilingual Portfolio

**Input** — [Spec](spec.md), [plan](plan.md), [research](research.md), [data model](data-model.md), [public contract](contracts/public-site.md), [quickstart](quickstart.md), constitution, supplied portfolio brief and English desktop wireframe.

Use the wireframe as the English light desktop reference. Carry its hierarchy into mobile, RTL and dark through the shared layout and tokens. Use approved CV facts and assets for publication.

## Format

Each task has an ID and repository-relative paths. [P] identifies work that can run alongside the listed parallel examples after its prerequisites. Story checks are written before the corresponding behavior.

## Phase 1 — Setup (Shared Infrastructure)

**Purpose** — Initialize the repo toolchain and prove the static rendering path.

- [X] T001 Set up Node 22, pinned pnpm, React 19, Vite and strict TypeScript in `.nvmrc`, `package.json`, `pnpm-lock.yaml`, `tsconfig.json` and `vite.config.ts`.
- [X] T002 Configure ESLint, Prettier, type-checked i18n and accessibility rules, and Conventional Commit hooks in `eslint.config.js`, `.prettierrc.json`, `.husky/pre-commit` and `.husky/commit-msg`.
- [ ] T003 Prove vite-react-ssg emits and hydrates nested English, French and Arabic HTML under root and repository base paths using `vite.config.ts` and `src/app/routes.tsx`. Record the pinned renderer matrix, static route-object decision and hosting tradeoffs in `docs/adr/0001-static-rendering.md`.
- [X] T004 Configure Vitest, Playwright for Chromium, Firefox and WebKit, deterministic fixtures and shared provider harness in `vitest.config.ts`, `playwright.config.ts` and `src/test/render.tsx`.

## Phase 2 — Foundational (Blocking Prerequisites)

**Purpose** — Provide shared tokens, validated records, locale interfaces and quality gates.

- [X] T005 [P] Author DTCG primitive, semantic light/dark and component tiers in `src/tokens/primitives.json`, `src/tokens/semantic.light.json`, `src/tokens/semantic.dark.json` and `src/tokens/component.json`. Take palette and hierarchy from the brief and wireframe, including contrast-safe category accents.
- [ ] T006 [P] Define Zod records in `src/content/schema.ts` using [data-model.md](data-model.md) for `Candidate profile.Name`, `Candidate profile.verified impact metrics`, `Candidate profile.contact links`, `Candidate profile.showPhone`, `Experience.Stable ID`, `Experience.dates`, `Experience.related project IDs`, `Selected work.Stable ID`, `Selected work.confidentiality status`, `Selected work.approved demo/repository/media references`, `Skill group and education.Stable IDs` and `Skill group and education.institution and dates where supplied`.
- [X] T007 [P] Define typed locale registry and Intl format helpers in `src/i18n/locales.ts` and `src/i18n/format.ts` following [data-model.md](data-model.md) for `Locale.Code`, `Locale.native name`, `Locale.direction` and `Locale.formatting locale`.
- [X] T008 Generate deterministic CSS and TypeScript outputs with Style Dictionary in `scripts/build-tokens.ts`, map tokens with Tailwind in `src/styles/index.css`, and check reference integrity, usage and AA contrast in both themes in `scripts/check-tokens.ts`. Record token decisions and generated outputs in `docs/design-tokens.md`.
- [ ] T009 Create token-based Container, Button, Link, Card and Pill primitives in `src/components/ui/`. Centralize focus cues, 44 × 44 action targets, external link attributes, logical layout and motion defaults.
- [X] T010 Configure per-request i18next instances for static rendering, typed ICU resources and deterministic hydration in `src/i18n/config.ts`, `src/i18n/types.d.ts` and `src/app/App.tsx`. Seed base resources under `public/locales/` using [data-model.md](data-model.md) for `Locale.translation resources` and `Locale.review status`.
- [X] T011 Wire build and check commands, package boundary/cycle checks, frozen installs, token drift, formatting, security scanning, and browser artifacts in `package.json`, `dependency-cruiser.cjs`, `.github/workflows/ci.yml`, `.github/workflows/codeql.yml` and `.github/dependabot.yml`. Add story-specific gates as their scripts land.

## Phase 3 — User Story 1 - Assess candidate fit (Priority: P1)

**Goal and independent check** — Show the role, impact, experience and primary actions. Verify the 360 × 640 hero, active anchors and two-interaction paths with public-link fixtures.

- [X] T012 [P] [US1] Add navigation, narrow hero and section anchor scenarios in `e2e/nav.spec.ts` and role-based shell checks in `src/features/shell/Header.test.tsx`.
- [X] T013 [P] [US1] Build the editorial hero with availability pill, indigo headline emphasis, three actions and dark profile card with initials or approved portrait and two stat tiles in `src/features/hero/Hero.tsx`.
- [X] T014 [P] [US1] Build paired outlined impact cards and inset About copy with a desktop side label in `src/features/highlights/Highlights.tsx` and `src/features/about/About.tsx`.
- [X] T015 [P] [US1] Build the Experience timeline with dated roles, marker rail, nested project summaries and technology pills in `src/features/experience/Experience.tsx`. Use stable anchors for related work.
- [X] T016 [P] [US1] Build the sticky RP-mark header, section links, mobile Radix menu, active section and skip link in `src/features/shell/Header.tsx`, `src/features/shell/MobileMenu.tsx` and `src/hooks/useActiveSection.ts`. Reserve controls for language and theme and expose reusable primary actions.
- [X] T017 [US1] Populate approved profile and experience records and localized content in `src/content/profile.ts`, `src/content/experience.ts` and `public/locales/`, then compose and verify the responsive section order in `src/app/PortfolioPage.tsx` with fixtures for pending release links.

## Phase 4 — User Story 2 - Read and share the portfolio in a preferred language (Priority: P1)

**Goal and independent check** — Switch EN → AR → FR at Experience and open the Arabic deep link in a fresh session.

- [X] T018 [P] [US2] Add root/locale contract, blocked-storage, keyboard switch, focus retention and Arabic deep-link scenarios in `e2e/language.spec.ts`.
- [X] T019 [US2] Implement base-aware root detection and no-script language links in `index.html` and `src/i18n/detect.ts`. Preserve the referral query and valid fragment and use [data-model.md](data-model.md) for `Visitor preferences.locale`.
- [X] T020 [P] [US2] Implement the native-label segmented control and polite announcements in `src/features/shell/LanguageSwitcher.tsx`. Update URL, root attributes and visible messages without reloading.
- [X] T021 [US2] Wire locale switching, focus/scroll preservation and per-script self-hosted font loading in `src/app/PortfolioPage.tsx` and `src/styles/fonts.css`. Verify logical mirroring, directional icons and isolation for mixed Arabic/Latin text.

## Phase 5 — User Story 3 - Verify work and take action (Priority: P1)

**Goal and independent check** — Follow public source and contact actions, inspect authorized work, and exercise localized and fallback CV downloads.

- [ ] T022 [P] [US3] Add approved English PDF, localized fallback, confidential work and direct contact scenarios in `e2e/cv-download.spec.ts` and `e2e/portfolio-actions.spec.ts`.
- [X] T023 [P] [US3] Build the tinted Selected Work section with a confidentiality note, six cards in a three-column desktop grid, colored category bands, dates and technology tags in `src/features/work/SelectedWork.tsx` and `src/content/work.ts`. Keep confidential project URLs unpublished.
- [X] T024 [P] [US3] Build the skills pill groups beside Education on desktop in `src/features/skills/Skills.tsx`, `src/features/education/Education.tsx`, `src/content/skills.ts` and `src/content/education.ts`.
- [X] T025 [P] [US3] Build the dark Contact panel with lime primary email action, configurable phone, LinkedIn and GitHub, then the minimal footer/source link in `src/features/contact/Contact.tsx` and `src/features/shell/Footer.tsx`.
- [X] T026 [US3] Implement base-aware CV resolution and shared primary actions in `src/content/cv.ts` and `src/features/shell/PrimaryActions.tsx`, using [data-model.md](data-model.md) for `CV document.Locale`, `CV document.approved PDF path`, `CV document.predictable filename` and `CV document.availability`. Connect approved media or pending states and integrate all sections in `src/app/PortfolioPage.tsx`.
- [X] T027 [US3] Write the recruiter-facing introduction, live link and screenshot slots, architecture/checks links and source rationale in `README.md` and `docs/architecture.md`. Verify actual links in the final release phase.

## Phase 6 — User Story 4 - Maintain accurate CV content (Priority: P1)

**Goal and independent check** — Edit one fact and localized description, then verify shared data, locale parity, and release failures.

- [X] T028 [P] [US4] Cover schema relations, translation errors and strict/preview placeholder behavior in `src/content/schema.test.ts` and `src/test/release-validation.test.ts`.
- [X] T029 [P] [US4] Enforce valid facts, IDs, date ranges, approved artifacts and references at build time in `scripts/check-content.ts`.
- [X] T030 [P] [US4] Validate message IDs, argument compatibility, locale plural categories and review flags in `scripts/check-i18n.ts` against [data-model.md](data-model.md)'s `Locale.translation resources` and `Locale.review status`.
- [X] T031 [US4] Report pending required inputs and fail strict release builds for unresolved placeholders in `src/content/placeholders.ts`, `scripts/check-placeholders.ts` and `package.json`. Preserve legitimate English PDF fallback and omitted optional media.
- [X] T032 [US4] Document CV links, authorized assets, adding projects/experience/languages and translation review in `docs/cv-links.md`, `docs/i18n.md` and `README.md`.

## Phase 7 — User Story 5 - Read comfortably and print a copy (Priority: P2)

**Goal and independent check** — Verify first paint, device theme changes, persistence, reduced motion and A4 print previews.

- [ ] T033 [P] [US5] Add deterministic theme and print checks in `e2e/theme.spec.ts` and `e2e/print.spec.ts`.
- [X] T034 [US5] Implement first-paint bootstrap, guarded persistence, matchMedia updates and the accessible theme toggle in `index.html`, `src/theme/ThemeProvider.tsx` and `src/features/shell/ThemeToggle.tsx`. Apply [data-model.md](data-model.md) for `Visitor preferences.theme mode`.
- [ ] T035 [P] [US5] Add light print styles with visible URLs, suppressed navigation and clip-free page breaks in `src/styles/print.css`. Verify English fits two A4 pages and French/Arabic remain readable.
- [ ] T036 [US5] Complete forced-colors and reduced-motion behavior in `src/styles/index.css`. Build the dev-only token preview in `src/features/tokens/TokenPreview.tsx` and check its accessibility in `e2e/a11y.spec.ts`.

## Phase 8 — User Story 6 - Discover and share a localized profile (Priority: P2)

**Goal and independent check** — Inspect built HTML and hosted status codes for every locale and recovery path.

- [X] T037 [P] [US6] Add built-output contract checks for localized metadata, alternate URLs, searchable HTML and real 404 responses in `e2e/public-site.spec.ts`.
- [X] T038 [P] [US6] Implement localized titles, previews, canonical/alternate URLs and Person data in `src/features/seo/Seo.tsx` and `src/features/seo/jsonld.ts`. Respect approved contact visibility, including metadata.
- [X] T039 [P] [US6] Generate sitemap, robots, icons and approved localized social images in `scripts/generate-sitemap.ts`, `public/robots.txt`, `public/manifest.webmanifest` and `public/og/`.
- [X] T040 [US6] Generate Pages-compatible localized recovery and app/section error boundaries in `scripts/generate-404.ts`, `src/app/NotFound.tsx` and `src/app/ErrorBoundary.tsx`. Include language links for script-disabled visitors.

## Phase 9 — User Story 7 - Measure CV referrals privately (Priority: P3)

**Goal and independent check** — Verify no default requests and only the allowed optional events when explicitly enabled.

- [X] T041 [P] [US7] Add default-off, event allowlist, duplicate-referral and failed-provider scenarios in `e2e/analytics.spec.ts`.
- [X] T042 [US7] Implement cookieless no-op defaults, explicit public config and allowed events in `src/lib/analytics.ts` and `.env.example`, following [data-model.md](data-model.md) for `Referral event.Event kind` and `Referral event.minimal non-identifying context`.
- [X] T043 [US7] Connect locale, CV download, GitHub/LinkedIn and referral actions in `src/app/PortfolioPage.tsx` and the shared action handlers. Ensure switching locale does not count the same arrival twice and provider failure leaves primary actions usable.

## Phase 10 — Polish & Cross-Cutting Concerns

**Purpose** — Complete the visual, technical and public-release verification.

- [X] T044 [P] Add visual comparisons in `e2e/visual.spec.ts`: English light at the supplied desktop composition, 375 px reflow, and English/Arabic in both resolved themes at 375 and 1280 px. Check type hierarchy, section rhythm, card grouping, RTL and overflow from 320–1920 px.
- [X] T045 [P] Add the full a11y/browser and coverage gates in `e2e/a11y.spec.ts`, `vitest.config.ts` and `.github/workflows/ci.yml`: zero component axe violations in EN/AR, zero serious/critical browser axe findings, and ≥80% lines and branches. Include keyboard and screen reader review in `README.md` verification instructions.
- [ ] T046 [P] Enforce mobile Lighthouse and bundle thresholds from `plan.md` in `lighthouserc.cjs`, `.size-limit.cjs` and `.github/workflows/performance.yml`. Validate Web Vitals, font loading, image optimization and locale chunking.
- [ ] T047 Finalize strict production build and Pages workflow in `scripts/finalize-html.ts` and `.github/workflows/deploy.yml`. Hash final inline bootstraps, verify CSP and referrer policy, enforce strict placeholders, and test root/subpath assets, 404 status and direct locale loads.
- [ ] T048 Complete the public repository release checklist in `docs/cv-links.md` and `README.md`. Verify clean-checkout commands, approved CV PDFs and screenshots, public check links, stable referral URL and QR, and signed-out profile → repo → live site within three clicks. Review public files, history and build output for secrets, confidential or unapproved material and stale placeholders before profile sharing.

## Dependencies & Execution Order

```text
Setup → Foundation → US1 / US2 / US3 / US4 / US5 / US6 / US7 → Polish → release walkthrough
```

- Within each story, write tests first, implement against its typed inputs, then integrate. Use fixtures for pending content, public URLs, and interfaces from other stories.
- US2 uses US1's shell and anchors for final integration. US3 fills US1's shared actions and page slots. US4 can validate fixture content before those sections are integrated. US5 connects the header toggle, while US6 uses the shared locale registry. US7 can be exercised with fixture actions before final wiring.
- Coordinate sequential edits to `src/app/PortfolioPage.tsx`, the shared locale files and `.github/workflows/ci.yml`. Complete strict build and deployment before the signed-out release walkthrough.

## Parallel Examples

| Story | Independent work after shared prerequisites |
| --- | --- |
| US1 | Separate the hero, About/highlights and timeline components. |
| US2 | Write routing checks separately from the native-label switcher. |
| US3 | Build work cards, Skills/Education and Contact/Footer in separate modules. |
| US4 | Implement content-schema checks alongside translation-resource checks. |
| US5 | Implement theme preferences and print styles separately after the test contracts. |
| US6 | Implement metadata and sitemap/assets separately against the locale registry. |
| US7 | Write event-contract checks while fixtures for contact and CV actions are prepared. |

## Implementation Strategy

Complete setup and foundation, then demo US1 as the first internal milestone. Add the other P1 stories before theme/print, localization discovery and optional analytics. Validate each increment independently. The recruiter-facing release requires the complete quality gates and signed-out walkthrough. Approved public inputs can arrive independently of preview implementation.

## Implementation status

The local portfolio is implemented with checked items tracked above. Several planned file splits were consolidated into the shared content, shell, browser suite, and build scripts.

- Chromium and Firefox passed 28 browser tests. The local WebKit runner failed before opening a page. Subpath output includes pre-rendered HTML for all three locales and prefixed asset URLs. The remaining live browser subpath check is pending.
- Component and unit coverage passed the 80% gate. The Lighthouse audit build met the configured score thresholds on all locales. Real-device Web Vitals and screen reader review remain release checks.
- The GitHub profile URL, repository URL, site origin, and owner-approved English CV path are required release inputs. Verify hosted URLs, public checks, history, and the recruiter journey before sharing the profile.
