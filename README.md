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
