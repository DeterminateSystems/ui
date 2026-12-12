# Determinate UI

`@determinate-systems/ui` is the React component library behind Determinate Systems' sites, such as [docs.determinate.systems](https://docs.determinate.systems) and [FlakeHub](https://flakehub.com) (and others in the future).

[Base UI](https://base-ui.com) provides standard accessibility-friendly UI behaviors for everything you can click, type into, or open, along with standard keyboard and screen reader behavior.
[StyleX](https://stylexjs.com) provides styling constructs, compiled at build time into one stylesheet, so your project doesn't need StyleX tooling of its own.

## What's in it

- **Layout:** `Stack` (a column), `Group` (a row), `Grid`, and `Container`, spaced on one scale, and `PageLayout`, a page's header, content, side panes, and footer, on the page's background.
- **Components:** `BusyIcon`, `CodeInline`, `ColorSchemeToggle`, `CopyButton`, `LabeledRadioInput`, and `LabeledTextInput`.
- **Dark mode:** `ColorSchemeToggle` and `ThemeProvider`, from next-themes, and a `<head>` script, `colorSchemeScript`, for sites that render in the browser.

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
To let readers choose, wrap your app in `ThemeProvider` and put a `ColorSchemeToggle` inside it, in your site's header, for example:

```tsx
import { ColorSchemeToggle, ThemeProvider } from "@determinate-systems/ui";

<ThemeProvider>
  <ColorSchemeToggle />
  {/* the rest of your app */}
</ThemeProvider>;
```

`ThemeProvider` is [next-themes](https://github.com/pacocoursey/next-themes)'s, and `useTheme` is exported too.
The toggle cycles through the system's setting, dark, and light.
The choice is kept in local storage under `theme`, and the scheme goes on `<html>` as a `data-theme` attribute, `light` or `dark`, so your own CSS can use it too.

On a server-rendered site, `ThemeProvider` sets `data-theme` before the page paints.
On a site that renders in the browser, like a Vite app, put `colorSchemeScript` in your `index.html`'s `<head>` to do the same, or the page flashes the other scheme while React loads:

```html
<script>
  (function () {
    var root = document.documentElement;
    var media = matchMedia("(prefers-color-scheme: dark)");
    function apply() {
      var theme;
      try {
        theme = localStorage.getItem("theme");
      } catch (e) {}
      if (theme !== "light" && theme !== "dark")
        theme = media.matches ? "dark" : "light";
      root.dataset.theme = theme;
    }
    apply();
    media.addEventListener("change", apply);
  })();
</script>
```

It's exported as a string from `@determinate-systems/ui/color-scheme`, if your build can inline it.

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
