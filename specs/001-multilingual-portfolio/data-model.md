# Data Model: Multilingual Portfolio

| Entity | Fields and relationships | Validation and lifecycle |
| --- | --- | --- |
| Candidate profile | Name, role key, city, availability key, summary keys, verified impact metrics, contact links, `showPhone` | One profile. Contact and metrics match approved sources. Respect phone visibility in site, metadata, and screenshots. |
| Experience | Stable ID, employer, role key, dates, achievement keys, technologies, related project IDs | Unique IDs, valid date ranges, explicit current status, valid project references. |
| Selected work | Stable ID, title, description and outcome keys, technologies, confidentiality status, approved demo/repository/media references | Validate references. Proprietary items carry a localized confidentiality note. Public links and media require owner authorization. |
| Skill group and education | Stable IDs, localized labels, ordered entries, institution and dates where supplied | Unique IDs and valid ranges. Omit unsupported credentials and optional assets. |
| Locale | Code (`en`, `fr`, `ar`), native name, direction, formatting locale, translation resources, review status | English LTR fallback, French LTR, Arabic RTL with Latin digits. Validate key parity, interpolation, and plurals, including six Arabic categories where used. Keep draft review status visible in maintenance documentation. |
| CV document | Locale, approved PDF path, predictable filename, availability | English PDF required for release. Use the active locale PDF if available and label English fallback clearly. Preview can represent files pending approval. |
| Visitor preferences | Optional locale and theme mode. Theme values `light`, `dark`, `system` | Ignore invalid persisted values and tolerate blocked storage. A supported URL locale takes priority. Default theme is system. |
| Referral event | Event kind and minimal non-identifying context | Allowed kinds are CV referral visit, locale selection, CV download, and outbound GitHub or LinkedIn click. Emit only when explicitly enabled. No contact data. |

Keep language-neutral CV facts in typed data and translate prose by stable key. Validate
data, relations, and locale resources on build. Pending required inputs get explicit
preview states and a summary diagnostic. Strict release builds fail on unresolved
required placeholders. Represent omitted optional assets and deliberate locale PDF
fallbacks separately from pending required inputs.
