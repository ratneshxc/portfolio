# Ratneshwar Pal · Engineering Portfolio

A multilingual, static portfolio for a full-stack engineering lead. It demonstrates
typed CV content, token-driven theming, Arabic RTL, accessible navigation, and
locale-specific pre-rendered pages. Selected work describes proprietary employer
projects through approved outcomes and architecture summaries.

![English light portfolio preview](docs/screenshots/en-light.png)

[French](docs/screenshots/fr-light.png) · [Arabic](docs/screenshots/ar-light.png) · [Dark theme](docs/screenshots/en-dark.png)

## Run locally

Use Node.js 22.12 or later in the Node 22 line. With nvm installed, run:

```sh
nvm install
nvm use
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

On macOS with Homebrew, use these commands to install and select Node 22 instead:

```sh
brew install node@22
export PATH="$(brew --prefix node@22)/bin:$PATH"
node --version
```

After installing dependencies with pnpm, either `pnpm dev` or `npm run dev` starts the server.
Run the Node selection command again in a new terminal if its default is still Node 18.

If Homebrew is blocked by outdated macOS Command Line Tools, run the dev server with an npm-managed Node 22:

```sh
npm exec --yes --package=node@22 --package=pnpm@10.34.9 -- npm run dev
```

This uses Node 22 for the command and keeps your terminal's default Node installation.

The optional settings in [.env.example](.env.example) take only public values.
The supplied English CV is bundled and serves as the fallback for French and Arabic.
The GitHub profile link comes from the CV. The source repository link is configured separately.

## Verify a clean checkout

```sh
pnpm tokens:check
pnpm typecheck
pnpm lint
pnpm format:check
pnpm deps:check
pnpm test
pnpm build
pnpm size
pnpm exec playwright install
pnpm e2e
```

- [Architecture](docs/architecture.md)
- [Design tokens](docs/design-tokens.md)
- [Localization and translation review](docs/i18n.md)
- [CV links and release review](docs/cv-links.md)

For release validation, run a keyboard-only walkthrough and review the header, locale switcher,
and contact actions with VoiceOver or NVDA. Check Arabic in both themes.

## Maintain the portfolio

1. Edit experience or work records in `src/content/portfolio.ts`.
2. Update matching prose in the three files in `public/locales/`.
3. Run the verification commands. Check all three locale pages before publishing.

Use Conventional Commits. To activate local commit hooks run
`git config core.hooksPath .husky` in a Git checkout.

## Release status

The public Pages URL and GitHub source repository URL are release inputs. Add the live site URL, and current public check links to this README once those entries have been verified.
The included captures show the local preview.

## Optional PostHog analytics

Set `RN_POSTHOG_PROJECT_TOKEN` and `RN_POSTHOG_HOST` in `.env.local` for local
testing, or as GitHub Pages environment variables for a deployed build. Use the PostHog
project token and your US or EU Cloud ingestion host. Enable recording in the PostHog
project’s Session Replay settings.

Choose **Allow analytics and replay** in the prompt or under **Analytics preferences** in the bottom corner.
Switch languages or download the CV, then inspect **Activity** for the initial
`$pageview` and the action events. Event details include browser, OS, and device
properties. With GeoIP enrichment enabled, inspect the country, region and city fields
that PostHog can infer from the connection. Check **Session Replay** for the masked replay.
Consent is remembered in the current browser tab across reloads. Use **Analytics preferences** to change it.
