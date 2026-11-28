# Quickstart: Validation Guide

Run these checks from the repository root after implementation. Use Node 22 LTS, the
project's pinned pnpm, and Playwright browser binaries. The live walkthrough additionally
requires the approved English CV PDF, public site and GitHub URLs, and approved screenshots.

```bash
nvm use
pnpm install --frozen-lockfile
pnpm exec playwright install
pnpm dev
```

Open the address printed by the dev server. Check the homepage hero at 360 × 640. Navigate
with the keyboard, verify the skip link and mobile focus restoration, and move through the
Experience anchor. Switch English → Arabic → French there and verify focus, scroll,
announcement, URL, and RTL. Reload after changing theme and locale. Verify first-paint
theme and device changes in System mode. Check print preview and CV fallback against the
[public contract](contracts/public-site.md).

## Quality checks

```bash
pnpm tokens:build
git diff --exit-code -- src/styles/tokens.generated.css src/tokens/tokens.generated.ts docs/design-tokens.md
pnpm typecheck
pnpm lint
pnpm format:check
pnpm i18n:check
pnpm tokens:check
pnpm test:coverage
pnpm build
pnpm size
pnpm e2e
pnpm lighthouse
pnpm knip
pnpm deps:check
pnpm audit --prod
```

Expect no token drift, type or lint findings, unresolved token references, or locale
parity failures. Check coverage, Web Vitals, bundle size, accessibility, and Lighthouse
against the [plan](plan.md) and constitution. Run component axe checks in English and
Arabic and browser axe checks across all locale and resolved-theme combinations.
Verify Arabic mirroring in both themes and conduct a keyboard and screen reader
walkthrough. Validate the built site with `pnpm preview` as well as on the Pages origin.

## Release rehearsal

1. Run `CI_STRICT_PLACEHOLDERS=true pnpm build` with approved assets and production
   base and origin configured. Verify localized HTML, crawl metadata, referral links,
   404 recovery, localized PDF fallback, and CSP on the deployed URL.
2. Use the public README instructions from a clean checkout. Confirm the documented
   commands work and the linked checks reflect the current public revision.
3. Review the public tree, history, screenshots, PDFs, and deploy output for secrets,
   confidential employer material, unapproved personal details, and placeholder copy.
4. Start from the shared GitHub profile in a signed-out browser. Reach the live site
   within three clicks, then verify the CV, source, and contact links. Test the printed
   referral URL and QR asset. Confirm there are no analytics requests in the default build.
