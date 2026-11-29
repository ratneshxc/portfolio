# Static rendering and hosting

Use Vite React SSG with static React Router route objects. Generate real HTML for English,
French and Arabic, plus the entry and recovery pages. Keep route data local and deployment
portable through `BASE_URL`. GitHub Pages is the release target. Verify nested document
paths and hydration under both root and project bases before release.

The initial lockfile resolves Node 22 with Vite 7, React 19, React Router 6.30, and
vite-react-ssg 0.9. The renderer receives the same base path as Vite assets.
Its React Helmet dependency declares a React 18 peer range. The app generates document
metadata during finalization, and runtime tests cover hydration on React 19.

Use Terser for production minification. It keeps the restored editorial layout and
localized CV copy within the 150 KB gzip JavaScript budget.
