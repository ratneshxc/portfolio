# Research: Multilingual Portfolio

## Static rendering and dependency compatibility

**Decision** — Keep vite-react-ssg as the default renderer. Use its route-object interface
to enumerate the three locale pages and emit nested HTML. Keep the route configuration
static and omit loaders, actions, and server data dependencies. Pin a released
React/Router/Vite/SSG combination after checking its peer and Node requirements. Verify
rendering, hydration, and direct navigation at both root and repository subpaths before
building the feature modules.

**Rationale** — The renderer's multi-route API requires route objects. This is a narrow
departure from the brief's data-router-free routing preference. It preserves the
constitution's static architecture and the brief's pre-rendering default.

**Alternatives considered** — A client-only SPA would miss the per-locale HTML
requirement. A custom Vite rendering pipeline would add integration work. Record the
renderer and route configuration in an ADR during scaffold.

Sources: [SSG route and output configuration](https://github.com/Daydreamer-riri/vite-react-ssg/blob/main/README.md),
[upstream dependency manifest](https://github.com/Daydreamer-riri/vite-react-ssg/blob/main/package.json).

## GitHub Pages URLs and recovery

**Decision** — Set the build and router base to the repository subpath for project
Pages, or `/` for root/custom-domain hosting. Pre-render locale directories. Ship one
root `404.html` with pathname-based locale recovery and an English fallback with links to
all locales when JavaScript is unavailable. Preserve valid anchors and `ref=cv` during
locale normalization. Use absolute canonical and reciprocal alternate URLs without referral
parameters. Set the locale-selection root as the default alternate.

**Rationale** — Physical localized documents work on direct requests without a server
rewrite. The host supports a custom root 404 document. Keep missing pages distinguishable
from successful pages and test the HTTP status on Pages.

**Alternatives considered** — An SPA rewrite depends on host behavior and adds a redirect
to valid localized deep links.

Sources: [Vite static deployment](https://vite.dev/guide/static-deploy),
[GitHub Pages custom 404](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site),
[Google localized page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Localization, Arabic, and translation validation

**Decision** — Use i18next with ICU support to retain the brief's plural and interpolation
syntax. Validate parity by message ID and validate ICU arguments and plural categories
per locale. For Arabic require zero, one, two, few, many, and other in count messages.
Use document-level direction, logical layout utilities, and inline isolation. Use
`Intl` for dates, numbers, and lists, with the brief's Latin-digit Arabic locale setting.

**Rationale** — Locale-specific plural rules require locale-aware checks, even when all
languages expose the same message IDs. The localized static HTML must already have the
correct direction before hydration.

**Alternatives considered** — Native i18next JSON plural suffixes would work with adjusted
resource conventions but would change the specified ICU authoring format.

Sources: [i18next ICU integration](https://github.com/i18next/i18next-icu),
[i18next plural handling](https://www.i18next.com/translation-function/plurals),
[W3C HTML direction guidance](https://www.w3.org/International/questions/qa-html-dir.en.html).

## Tokens, first paint, and security policy

**Decision** — Compile DTCG common primitives, optional component aliases, and one semantic
palette per theme with Style Dictionary. Map the resulting properties through Tailwind
`@theme inline`. Check deterministic output, contrast, references, and generated drift.
Resolve theme before rendering CSS. Hash exact final inline bootstrap bytes after
production transforms and apply the CSP before controlled resources. Document that
Pages meta CSP cannot enforce `frame-ancestors`.

**Rationale** — Each theme uses the same token names and layout. An early bootstrap
prevents a flash. Final-output hashes and production tests catch changes caused by
minification or static rendering.

**Alternatives considered** — Runtime styling or post-hydration theme selection would
conflict with token or first-paint requirements.

Sources: [Style Dictionary token formats](https://styledictionary.com/info/tokens/),
[Tailwind theme variables](https://tailwindcss.com/docs/theme),
[W3C Content Security Policy](https://www.w3.org/TR/CSP/).

## Public repository handoff

**Decision** — Make the portfolio identifiable by repository name and description.
Use a pinned repository on the owner profile where practical and verify the signed-out
journey, public checks, reproducible README instructions, and public-content review before
profile sharing. Treat approved CV files, final public URLs, screenshots, and profile
settings as release inputs. Preview builds can proceed with explicit pending states.

**Rationale** — Recruiters can start on GitHub. Discoverability and verifiable public
evidence matter even when the live portfolio itself works.

**Alternatives considered** — Relying on repository list ordering leaves discovery
dependent on unrelated profile activity.

Source: [GitHub profile pinning](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile).
