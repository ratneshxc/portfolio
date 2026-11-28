# Public Site and Repository Contract

Examples below omit the deployment base path. Build links, redirects, assets, and local
router navigation with the configured base. Production metadata uses absolute public URLs.

| Surface | Expected behavior |
| --- | --- |
| `/` | Resolve saved locale, supported browser locale, then English. Preserve `ref=cv` and valid section fragments. Provide links to all locales when automatic selection is unavailable. |
| `/en/`, `/fr/`, `/ar/` | Serve pre-rendered locale HTML with correct language, direction, localized metadata, canonical URL, and alternates including the default. URL locale wins over preference. |
| `/{locale}/#experience` and other section fragments | Stable section anchors across languages. Switching locales preserves focus and section context without full reload, updates metadata, and announces the new language. |
| Invalid URL | Unknown locale redirects to English for a recoverable homepage link. A missing path under a supported locale shows localized recovery and a working home link. The Pages 404 response selects the supported locale from the URL before presenting recovery. Without JavaScript, show English recovery and links to all locales. |
| CV download | Serve an approved same-locale PDF when available. Identify the English fallback. An unavailable English PDF blocks a release, with an unavailable state in preview. |
| Sitemap and social metadata | List canonical locale URLs with alternates. Each locale has crawlable localized content and share metadata. Preview and token reference pages stay out of production. |
| Contact and external links | Approved GitHub, LinkedIn, and email destinations. Configurable phone visibility. No form in the initial release. |
| Optional analytics | Disabled by default. Cookieless, allowlisted events only. Tracking failure cannot block primary actions. |
| Public GitHub repository | Signed-out visitors can find it from the shared profile and reach the live site within three clicks. README introduces the work with a screenshot and links to architecture, setup, verification, and current public checks. |

Hosted validation covers root and project-base links, trailing-slash handling, direct
localized loads, recovery, referral preservation, CV fallback, and assets loaded without
credentials. Confirm that canonical and alternate URLs stay free of referral parameters.
