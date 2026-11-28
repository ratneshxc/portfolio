# Implementation Plan: Multilingual Portfolio

**Branch**: `001-multilingual-portfolio` (Spec Kit context) | **Date**: 2026-11-28 | **Spec**: [Feature specification](spec.md)

**Input**: The feature specification, constitution v1.0.0, and attached portfolio agent brief.

## Summary

Build a static, CV-linked portfolio for Ratneshwar Pal with English, French, and Arabic
entry points. Share the Editorial layout across light and dark palettes, with Arabic RTL
and a system theme. Support the recruiter journey in both directions between the live site
and the public GitHub repository. Verify approved content, localization, accessibility,
performance, and the public repository before sharing the profile link.

## Technical Context

**Language/Version**: Node 22 LTS, pnpm with a committed lockfile, and strict TypeScript.

**Primary Dependencies**: Vite, React 19, React Router with static route objects and no loaders or actions, vite-react-ssg
as the preferred static renderer, Tailwind CSS v4, Style Dictionary v4, Radix UI,
i18next and react-i18next with browser detection, Zod, and named lucide-react imports.

**Storage**: Versioned CV data, locale resources, DTCG tokens, and approved static assets.
Guarded browser storage for locale and theme preferences. No server or database.

**Testing**: Vitest, React Testing Library, user-event, jest-axe, Playwright with axe,
Lighthouse CI, size-limit, ESLint, Prettier, Knip, dependency-cruiser, and CodeQL.

**Target Platform**: GitHub Pages under the repository base path or a verified custom
domain. Responsive browsers from 320 to 1920 px, with Playwright coverage on Chromium,
Firefox, and WebKit and the additional browser review required by SC-003.

**Project Type**: One statically deployed web application.

**Performance Goals**: LCP < 2.0 s, CLS < 0.05, INP < 200 ms on mid-range mobile over 4G.
Initial gzip budgets are 150 KB JS and 30 KB CSS. Fail regressions greater than 10%.
Mobile Lighthouse targets are Performance ≥ 95, Accessibility 100, Best Practices ≥ 95,
and SEO 100.

**Constraints**: WCAG 2.2 AA in all locales and themes. Public CV facts and assets require
approval. Keep analytics off by default and the form outside the initial release.
Verify locale routes, assets, and canonical URLs under both root and project hosting.

**Scale/Scope**: Three localizable homepages with anchored CV sections, localized
recovery, language and theme controls, CV PDFs with fallback, print, and social previews.
Source documentation and the recruiter-facing repository are release deliverables.

## Constitution Check

| Principle | Before research | Post-design evidence |
| --- | --- | --- |
| Static and layered architecture | Pass | Static route and hosting contract. App composes typed data and features. CI checks cycles and layer edges. |
| Verified and localized content | Pass | Data model defines validation, translation review, and release input handling. Runtime contract defines locale precedence and direction. |
| Token-driven design | Pass | DTCG inputs generate CSS and typed outputs. Contrast, reference integrity, usage, and drift checks are planned. |
| Accessible and performant by default | Pass | Quickstart maps the locale and theme matrix, critical flows, assistive technology, and performance gates. |
| Privacy and security by design | Pass | Direct contact by default, bounded cookieless events, CSP, and public repository review before profile sharing. |

These are design checks. Build, deployment, and release checks become verifiable once the
application exists.

## Project Structure

### Documentation (this feature)

```text
specs/001-multilingual-portfolio/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/public-site.md
└── checklists/requirements.md
```

### Source Code (repository root)

```text
.github/workflows/   # Quality checks, Pages deployment, CodeQL
docs/                # Architecture, ADRs, tokens, i18n, CV links
e2e/                 # Browser journeys, axe, RTL screenshots
public/              # Approved PDFs, fonts, and localized social images
scripts/             # Content, i18n, tokens, placeholders, and sitemap checks
src/
├── app/             # Router, providers, page composition, recovery
├── features/        # Shell, CV sections, and localized SEO
├── components/      # Shared token-based primitives
├── content/         # Schemas, facts, publication rules, placeholders
├── i18n/            # Locale definitions, resources, formatting
├── theme/           # Theme resolution, persistence, subscriptions
├── lib/             # Shared helpers, optional analytics
├── tokens/          # DTCG inputs and generated typed artifact
├── styles/          # Generated CSS, Tailwind mapping, print
└── test/            # Shared fixtures and render harness
```

**Structure Decision**: App composition supplies data and state to feature components.
Features can consume shared UI and lower-level utilities. Shared UI receives localized labels
and values from callers. Enforce import boundaries and cycle checks, including for locale
and theme helpers.

## Delivery Sequence

1. Scaffold the toolchain and quality checks. Verify static prerendering and hydration on
   the chosen dependency versions under a Pages-style subpath. Record the renderer,
   design-token, and hosting decisions in ADRs.
2. Build tokens and themes, then locale selection, Arabic RTL, and validated content.
3. Implement sticky navigation, mobile menu, anchors, portfolio sections, CV and contact
   actions, print styling, and localized recovery.
4. Generate per-locale metadata, sitemap, and social previews. Verify PDF fallback and
   referral attribution. Keep optional analytics disabled in the default build.
5. Complete browser, accessibility, performance, and fresh-checkout checks. Audit public
   files and history, then verify the signed-out GitHub profile → repo → live site journey.

## Complexity Tracking

No constitution exceptions are planned.
