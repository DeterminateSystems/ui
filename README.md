# `@determinate-systems/ui`

## Usage

The only special note here is that there is a bundled CSS file that needs to be imported alongside the usual React components. Most bundlers are able to ingest CSS, so this import statement should suffice:

```javascript
import "@determinate-systems/ui/reset.min.css";
import "@determinate-systems/ui/index.min.css";
```

And, add this to your `<head>` so fonts work:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300..700&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap"
  rel="stylesheet"
/>
```

Components are styled with [StyleX](https://stylexjs.com), compiled at build time into `index.min.css`, so consuming projects don't need StyleX tooling of their own. Dark mode follows the `color-scheme` of the element a component sits in: by default the operating system's setting, or whatever `ColorProvider` picks.

### Code languages

`Highlight` and `CodeBlock` know shell (with `console` sessions), Nix, JSON, YAML, TOML and diff. A site lists any others in one config file at its root, as Expressive Code's are in `ec.config.mjs`:

```typescript
// determinate-ui.config.ts
import { defineConfig } from "@determinate-systems/ui/config";
import { netrc, rego } from "@determinate-systems/ui/langs";
import rust from "@shikijs/langs/rust";
import terraform from "@shikijs/langs/terraform";

export default defineConfig({
  languages: [rust, terraform, netrc, rego],
});
```

The library reads it at build time, through its Vite plugin or its Astro integration:

```typescript
// vite.config.ts
import determinateUI from "@determinate-systems/ui/vite";

export default defineConfig({ plugins: [determinateUI()] });
```

```javascript
// astro.config.mjs
import determinateUI from "@determinate-systems/ui/astro";

export default defineConfig({ integrations: [determinateUI()] });
```

```typescript
// next.config.ts
import { withDeterminateUI } from "@determinate-systems/ui/next";

export default withDeterminateUI({
  // the site's own Next.js config
});
```

Next.js's wrapper works with Turbopack and webpack alike. One of the three is required, even with no config file. The grammars are [Shiki's](https://shiki.style/languages), from `@shikijs/langs`, and a site's bundles carry only the ones it lists. `@determinate-systems/ui/langs` has two that Shiki lacks: Rego and netrc. A block in a language that isn't listed shows as plain text.

### Expressive Code

Sites that highlight code with [Expressive Code](https://expressive-code.com) can use the same colours as the `Highlight` component. The two themes are in their own entry point, which has no React and no CSS, so a config file can import it:

```javascript
// astro.config.mjs
import expressiveCode from "astro-expressive-code";
import {
  determinateDark,
  determinateLight,
} from "@determinate-systems/ui/expressive-code";

export default defineConfig({
  integrations: [
    expressiveCode({ themes: [determinateDark, determinateLight] }),
  ],
});
```

By default, Expressive Code switches between the two with the operating system's dark mode. To follow your site's own switch instead, set its `themeCssSelector` option.

## Development

Run `npm run storybook` to start Storybook on port 6006 (`npm run storybook -- -p 6007` if that port is taken). It compiles StyleX itself, so it doesn't need a build of `lib/`. `process-compose` runs Storybook alongside `npm run watch`, which rebuilds `lib/` as you edit.

`npm test` runs every story in a headless browser: its play function, then an axe accessibility check that fails the story on any violation. CI runs it on every pull request. It uses Playwright's Chromium (`npx playwright install chromium`); to use an installed Chrome instead, run `PLAYWRIGHT_CHANNEL=chrome npm test`.

Remember to use `npm run format:fix` to match Prettier's expected formatting style.

## Notes

`reset.min.css` is the Tailwind CSS reset sheet, `preflight`.
