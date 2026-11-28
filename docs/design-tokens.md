# Design tokens

Edit the DTCG JSON in `src/tokens/`. Primitive values feed separate light and dark semantic
palettes. Optional component aliases resolve through the semantic layer. Tailwind utilities
map semantic CSS custom properties through `@theme inline`.

Run `pnpm tokens:build` after any change and commit the generated CSS and TypeScript.
Run `pnpm tokens:check` to check generated drift and contrast in both palettes.
