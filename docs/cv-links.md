# CV and public repository release review

1. Approve the CV documents, screenshots, contact details, and public GitHub destinations.
   Put approved PDFs under `public/cv/` and map their paths through the settings in
   `.env.example`. English is the release fallback.
2. Set the HTTPS site URL and base path for GitHub Pages. Run
   `CI_STRICT_PLACEHOLDERS=true pnpm build`. Add the approved canonical CV link with
   `?ref=cv` to the CV and generate a QR asset pointing to the same URL.
3. Review public files, PDFs, screenshots, history, and the built output for secrets,
   confidential employer content, unapproved personal details, and placeholders.
4. Check a fresh clone using the README instructions. Add the verified live link,
   current public check links, and locale/theme screenshots to the README.
5. In a signed-out browser, start from the profile link and reach the live site in at
   most three clicks. Verify the CV download, source link, contact actions, and CV QR.
