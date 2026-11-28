# Architecture

Vite React SSG creates HTML for each locale. React Router hydrates the same route objects
in the browser. The application layer composes independent portfolio sections and connects
locale, theme, and navigation preferences. Presentational components consume typed content,
translation functions, and semantic tokens.

Build scripts validate CV relations and locale keys, check tokens, generate metadata and
recovery, and apply a content security policy to the final HTML. GitHub Pages serves the
static output with a repository base path or verified custom domain. GitHub Pages meta CSP
can authorize hashed scripts but cannot enforce `frame-ancestors`.

Analytics uses an optional cookieless endpoint with an event allowlist and defaults to
disabled. Approved contact links work directly without an application backend.
