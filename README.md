# `@determinate-systems/ui`

The React components behind Determinate Systems' sites, such as [docs.determinate.systems](https://docs.determinate.systems) and [FlakeHub](https://flakehub.com).
They're simple, technical, and on brand in light and dark mode.

[Base UI](https://base-ui.com) handles everything you can click, type into, or open, along with its keyboard and screen reader behavior.
[StyleX](https://stylexjs.com) styles everything, compiled at build time into one stylesheet, so your project doesn't need StyleX tooling of its own.

## What's in it

- **Layout:** `Stack` (a column), `Group` (a row), `Grid`, and `Container`, spaced on one scale.
- **Components:** `Avatar`, `Badge`, `Brandmark`, `BusyIcon`, `Button`, `Callout`, `Card`, `CodeBlock`, `CodeInline`, `ColorSchemeToggle`, `CopyButton`, `DropdownMenu`, `Highlight`, `InstallCTA`, `LabeledRadioInput`, `LabeledTextInput`, `Navbar`, `PageLayout`, and `Tabs`.
- **Theming:** `ColorProvider`, which picks light or dark mode and remembers the reader's choice.

Storybook has every component with its options and examples.
See [Development](#development) to run it.

## Usage

Install the package:

```shell
npm install @determinate-systems/ui
```

Import the two stylesheets once, at your app's root.
The first is a reset (Tailwind's [Preflight](https://tailwindcss.com/docs/preflight)), and the second has every component's styles:

```javascript
import "@determinate-systems/ui/reset.min.css";
import "@determinate-systems/ui/index.min.css";
```

The components use Work Sans and Fira Code but don't ship them, so add them to your `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300..700&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap"
  rel="stylesheet"
/>
```

### Dark mode

Components follow the `color-scheme` of the element they sit in.
By default, that's your operating system's setting.
To let readers choose, wrap your app in `ColorProvider` and put a `ColorSchemeToggle` inside it, in a `Navbar`, for example:

```tsx
import { ColorProvider, ColorSchemeToggle } from "@determinate-systems/ui";

<ColorProvider>
  <ColorSchemeToggle />
  {/* the rest of your app */}
</ColorProvider>;
```

The toggle cycles through light, dark, and the system's setting.
`ColorProvider` puts the scheme on `<html>` as a `data-theme` attribute, `light` or `dark`, so your own CSS can use it too.
It keeps the reader's choice in local storage under `theme`, and removes it when the reader goes back to the system's setting.
Outside a `ColorProvider`, the toggle renders nothing.

To keep the first paint from flashing the wrong scheme, put the script from `colorSchemeScript` in your `<head>`.
It reads the stored choice, or else the system's setting, and sets `data-theme` before anything renders.
Its entry point has no React and no CSS, so a server-rendered layout can import it:

```tsx
import { colorSchemeScript } from "@determinate-systems/ui/color-scheme";

<script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />;
```

### Code languages

`Highlight` and `CodeBlock` know shell (including `console` sessions), Nix, JSON, YAML, TOML, and diff out of the box.
You add others in one config file at your site's root, the way Expressive Code uses `ec.config.mjs`:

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

The grammars are [Shiki's](https://shiki.style/languages), from `@shikijs/langs`.
`@determinate-systems/ui/langs` adds two that Shiki lacks: Rego and netrc.
Your bundles carry only the languages you list, and a block in any other language shows as plain text.

The library reads the file at build time, so your build needs our Vite plugin or Next.js wrapper.
You need one of them even if you have no config file.

```typescript
// vite.config.ts
import determinateUI from "@determinate-systems/ui/vite";

export default defineConfig({ plugins: [determinateUI()] });
```

```typescript
// next.config.ts
import { withDeterminateUI } from "@determinate-systems/ui/next";

export default withDeterminateUI({
  // your Next.js config
});
```

The Next.js wrapper works with both Turbopack and webpack.

### Expressive Code

If your site renders code at build time with [Expressive Code](https://expressive-code.com), `expressiveCode()` gives you our setup in one call.
It returns Expressive Code's options with our themes, the same colors as `Highlight`, and the code well's look.
It switches themes with the `data-theme` attribute that `ColorProvider` and the head script set, and falls back to the operating system's setting without one.
You pass it the languages Shiki doesn't ship, the same way as in `determinate-ui.config.ts`:

```javascript
// ec.config.mjs, with Astro
import { defineEcConfig } from "astro-expressive-code";
import { expressiveCode } from "@determinate-systems/ui/expressive-code";
import { rego } from "@determinate-systems/ui/langs";

export default defineEcConfig(expressiveCode({ languages: [rego] }));
```

Elsewhere, pass the result to `rehype-expressive-code` or to `new ExpressiveCode()`.
Every directive Expressive Code ships works in a code fence's meta:

- `title="flake.nix"` and `frame="terminal"` for frames
- `{2, 4-6}`, `ins={3}`, `del={4}`, `"text"`, and `/regex/` for markers
- `showLineNumbers` and `startLineNumber=42` for line numbers
- `collapse={10-20}` for collapsible sections
- `wrap` for long lines

To add directives of your own, pass more plugins in `plugins`.
Any other Expressive Code option you pass wins over ours.
If you only want the colors, the `determinateLight` and `determinateDark` themes are exported too.

### Install target

`InstallCTA` shows the install steps for the reader's system.
To pick that system before React loads, so the card doesn't jump, put the script from `installTargetScript` in your `<head>`.
Its entry point has no React and no CSS, so a server-rendered layout can import it:

```tsx
import { installTargetScript } from "@determinate-systems/ui/install-target";

<script dangerouslySetInnerHTML={{ __html: installTargetScript() }} />;
```

## Development

You need Node.js.
If you use Nix, `nix develop` gives you a shell with Node.js, codespell, and process-compose.

```shell
npm ci
npm run storybook
```

Storybook runs on port 6006 (`npm run storybook -- -p 6007` if that port is taken).
It compiles StyleX itself, so it doesn't need a build of `lib/`.
The sun and moon button in its toolbar switches everything, Storybook included, between light and dark mode.
`process-compose up` runs Storybook alongside `npm run watch`, which rebuilds `lib/` as you edit.

`npm test` runs every story in a headless browser: first its `play` function, if it has one, then an [axe](https://github.com/dequelabs/axe-core) accessibility check that fails the story on any violation.
It uses the Chromium that the Nix dev shell (`nix develop`) provides, built for the Playwright version that `package.json` pins.
To use your installed Chrome instead, run `PLAYWRIGHT_CHANNEL=chrome npm test`.

CI runs these checks on every pull request, so run them before you push:

```shell
npm run format   # Prettier (npm run format:fix to fix)
npm run build    # the library and its types
npm test         # the stories, with axe
nix develop -c codespell src
```

[`AGENTS.md`](./AGENTS.md) has the rules for adding a component: how it should look, which pieces to build it from, and how to style it and write its stories.
