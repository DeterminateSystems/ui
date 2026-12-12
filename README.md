# Determinate UI

`@determinate-systems/ui` is the React component library behind Determinate Systems' sites, such as [docs.determinate.systems](https://docs.determinate.systems) and [FlakeHub](https://flakehub.com) (and others in the future).

[Base UI](https://base-ui.com) provides standard accessibility-friendly UI behaviors for everything you can click, type into, or open, along with standard keyboard and screen reader behavior.
[StyleX](https://stylexjs.com) provides styling constructs, compiled at build time into one stylesheet, so your project doesn't need StyleX tooling of its own.

## What's in it

- **Layout:** `Stack` (a column), `Group` (a row), `Grid`, and `Container`, spaced on one scale, and `PageLayout`, a page's header, content, side panes, and footer, on the page's background.
- **Components:** `BusyIcon`, `CodeInline`, `ColorSchemeToggle`, `CopyButton`, `LabeledRadioInput`, and `LabeledTextInput`.
- **Theming:** `ColorProvider`, which picks light or dark mode and remembers the reader's choice.

Storybook has every component with its options and examples, and pages for the theme's colors and fonts.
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
To let readers choose, wrap your app in `ColorProvider` and put a `ColorSchemeToggle` inside it, in your site's header, for example:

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
