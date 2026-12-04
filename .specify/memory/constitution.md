<!--
Sync Impact Report
Version change: 1.1.0 → 1.2.0
Modified principle: Privacy and Security by Design separates automatic event tracking from consented replay.
Principles established: Static and Layered Architecture, Verified and Localized
Content, Token-Driven Design, Accessible and Performant by Default, and
Privacy and Security by Design.
Sections added: Engineering Constraints and Delivery and Quality Gates.
Sections removed: none.
Follow-up TODOs: none.
-->
# Ratneshwar Pal Portfolio Constitution

## Core Principles

### I. Static and Layered Architecture

The portfolio MUST ship pre-rendered HTML for every supported locale and MUST run on static
hosting without an application server or database. Code MUST follow one-way dependencies from
`app` through `features` and shared `components` to `lib` and `tokens`. CI MUST reject
reverse dependencies and cycles. Page and section composition MUST wire content and state.
Presentational components MUST render typed props.

### II. Verified and Localized Content

Published CV facts MUST come from the owner's supplied CV sources. Where available,
`portfolio-spec.md` governs portfolio content and feature scope. Language-neutral facts MUST
live in typed, Zod-validated data. All user-facing prose, including accessibility labels and
metadata, MUST use typed translation keys. Names, metrics, and technology names MUST preserve
the source values. Proprietary work MUST carry a confidentiality note and MUST omit public
source and demo links unless the owner supplies authorized links.

English, French, and Arabic MUST ship with locale-prefixed URLs and correct HTML `lang` and
`dir` attributes. Locale switches MUST preserve scroll and focus and announce the change.
Arabic MUST use logical layout properties and isolate mixed-direction text. Locale-specific
formatting MUST use `Intl`. French and Arabic drafts MUST remain marked as unreviewed until
native review. Build checks MUST report all unresolved placeholders, and strict production
builds with `CI_STRICT_PLACEHOLDERS=true` MUST fail on any remaining placeholder.

### III. Token-Driven Design

W3C DTCG JSON MUST be the source for visual tokens. Components MUST consume semantic or
component tokens. Component tokens MUST resolve through semantic tokens, and primitive values
MUST stay in the token sources. Component styles MUST avoid raw color, spacing, type, radius,
and shadow values. CI MUST verify that generated tokens are reproducible and current, resolve
all references, and pass contrast checks in both themes. Unused primitive or semantic tokens
MUST fail the check. Unused component tokens MUST produce warnings.

Light, dark, and system modes MUST share the same layout, with system as the default. The
resolved theme MUST be set on the root element before first paint. Theme palettes MUST change
through semantic tokens. Any styling exception outside the token system MUST be documented in
an architecture decision record (ADR).

### IV. Accessible and Performant by Default

Every feature MUST meet WCAG 2.2 AA across all supported locales and both resolved themes.
Reviews MUST verify keyboard operability, visible focus, semantic landmarks, a skip link,
reduced-motion support, and usable forced-colors styling. Buttons and switchers MUST provide
44 × 44 px targets. Layouts MUST support widths from 320 px to 1920 px without page-level
horizontal scrolling. Verify Arabic mirroring in both themes.

Every locale MUST expose localized metadata, canonical and alternate URLs, and sitemap
entries. Performance and accessibility MUST be verified against the release gates below.

### V. Privacy and Security by Design

Secrets MUST stay out of source, history, and browser configuration. Public configuration MUST
be documented in `.env.example`. Production MUST use a restrictive content security policy
with hashed inline scripts and explicit third-party origins. Hosting limitations MUST be
documented. External links MUST use `noopener noreferrer`.

Contact MUST default to email and profile links. If enabled, an external contact form MUST
validate input on both sides, apply spam controls, and avoid logging personal information.
Analytics MUST be opt-in at deployment and cookieless. The basic analytics endpoint is
limited to locale selection, CV downloads, outbound profile clicks, and CV referral visits.
Configured PostHog MAY automatically collect an initial pageview with approximate IP-derived
location and browser and device properties. Session replay requires explicit visitor opt-in.
Replay MUST mask inputs and page text, block the contact section, and allow the visitor to stop
collection. Third-party origins MUST be covered by content security policy.

## Engineering Constraints

- Use Node 22 LTS, pnpm with a committed lockfile, Vite, React 19 function components and
  hooks, strict TypeScript, and React Router with locale-prefixed routes.
- Use Tailwind CSS v4 mapped to generated Style Dictionary v4 tokens, Radix UI for accessible
  interactive primitives, i18next for localization, and Zod for content validation.
- Default to `vite-react-ssg` for pre-rendering and GitHub Pages for hosting. Use the Editorial
  layout with the Bento dark palette. Record these defaults and later departures in ADRs.
- Prefer platform features. Every added dependency MUST have a written justification in an
  ADR or pull request. Use frozen lockfile installs in CI.

## Delivery and Quality Gates

Plan each feature before coding and deliver it in reviewable milestones. Use small Conventional
Commits. Each pull request MUST show how it meets the feature's acceptance criteria, cover all
applicable locale and theme combinations, and update the relevant documentation. Required CI
checks MUST pass before merge.

| Gate | Required result |
| --- | --- |
| Type checking, lint, and formatting | Zero type errors or lint warnings. Formatting check passes. |
| Content, translations, and tokens | Valid content schemas, no missing or unused translation keys, valid plural forms, and passing token integrity and contrast checks. |
| Unit and component tests | At least 80% line and branch coverage in `src/`, excluding generated files and the token preview route. |
| Browser and accessibility tests | Critical flows pass in Chromium, Firefox, and WebKit. Component axe reports zero violations in English and Arabic. E2E axe reports zero serious or critical violations across supported routes, locales, and resolved themes. |
| Mobile Lighthouse CI | Performance ≥ 95, accessibility = 100, best practices ≥ 95, and SEO = 100. |
| Bundle budgets | Initial gzip sizes ≤ 150 KB JavaScript and ≤ 30 KB CSS. Regressions greater than 10% fail. |
| Dependencies and security | Layer and cycle checks pass, Knip and CodeQL are clean, and the production dependency audit reports no high or critical findings. |

Performance acceptance targets on mid-range mobile over 4G are LCP < 2.0 s, CLS < 0.05, and
INP < 200 ms. Tests MUST be deterministic and exercise user-visible behavior, including
keyboard navigation, locale switching, theme persistence, and CV download.

## Governance

This constitution governs engineering decisions across specifications, plans, implementation,
and review. Feature specifications govern content and scope within these rules. Reviewers
MUST verify compliance and record the supporting checks before merge.

Amendments MUST document the rationale, affected work, and any migration steps. The project
owner MUST approve amendments before they take effect. Each amendment MUST update the version
and last-amended date. Increment MAJOR for incompatible changes or removals, MINOR for new
principles or material additions, and PATCH for clarifications without policy changes.

**Version**: 1.2.0 | **Ratified**: 2026-11-28 | **Last Amended**: 2026-12-04
