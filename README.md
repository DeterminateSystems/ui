# Determinate UI

`@determinate-systems/ui` is Determinate Systems' React component library.

[Base UI](https://base-ui.com) provides standard accessibility-friendly UI behaviors for everything you can click, type into, or open, along with standard keyboard and screen reader behavior.
[StyleX](https://stylexjs.com) provides the styles.
The package ships them uncompiled, and your site compiles them along with its own, so your stylesheet holds only the components you use.

## What's in it

- **Layout:** `Stack` (a column), `Group` (a row), `Grid`, and `Container`, spaced on one scale, and `PageLayout`, a page's header, content, and footer, on the page's background, in a wide or a narrow width.
- **Components:** `Banner`, `Brandmark`, `BusyIcon`, `CloseButton`, `CodeInline`, `ColorSchemeToggle`, `CopyButton`, `LabeledRadioInput`, `LabeledTextInput`, and `Logo`.
- **Dark mode:** `ColorSchemeToggle` and `ThemeProvider`, from next-themes, and a `<head>` script, `colorSchemeScript`.
- **Dismissals:** a `<head>` script, `dismissedScript`, that hides a dismissed `Banner` or `Callout` before the page paints.

Storybook has every component with its options and examples, from atoms up to templates, and pages for the theme's colors and fonts.
See [Development](#development) to run it.

## Usage

Install the package:

```shell
npm install @determinate-systems/ui
```

### Compiling StyleX

The package ships its StyleX styles uncompiled, so your site compiles them along with its own.
With Vite, add StyleX's plugin, which finds this package and compiles it with your own code:

```javascript
// vite.config.js
import stylex from "@stylexjs/unplugin";

export default defineConfig({
  plugins: [stylex.vite({ lightningcssOptions: { minify: true } }), react()],
});
```

For other bundlers, see StyleX's [installation guide](https://stylexjs.com/docs/learn/installation/).

Your `package.json` needs a [`browserslist`](https://github.com/browserslist/browserslist) of browsers with [`light-dark()`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark), as this one's is.
For older browsers, StyleX rewrites `light-dark()` to follow the system's setting, and dark mode ignores the reader's choice.

### Styles and fonts

Import the global stylesheet once, at your app's root.
It has what every page needs, whichever components it uses: a reset (Tailwind's [Preflight](https://tailwindcss.com/docs/preflight)) and the dark mode rules.

```javascript
import "@determinate-systems/ui/global.min.css";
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

### Components

Import each component from its own path:

```tsx
import CodeInline from "@determinate-systems/ui/CodeInline";
```

StyleX compiles every module your build loads.
Importing from the package's root loads every component, so your CSS gets every component's styles, used or not.

Your own StyleX styles can use the theme's tokens:

```tsx
import { colors, space } from "@determinate-systems/ui/tokens.stylex";
```

### Dark mode

Components follow your operating system's setting until the reader picks one.
To let them, wrap your app in `ThemeProvider` and put a `ColorSchemeToggle` inside it, in your site's header, for example:

```tsx
import { ThemeProvider } from "@determinate-systems/ui/color-scheme";
import ColorSchemeToggle from "@determinate-systems/ui/ColorSchemeToggle";

<ThemeProvider>
  <ColorSchemeToggle />
  {/* the rest of your app */}
</ThemeProvider>;
```

`ThemeProvider` is [next-themes](https://github.com/pacocoursey/next-themes)'s, and `useTheme` is exported beside it.
The toggle cycles through the system's setting, dark, and light.
The choice is kept in local storage under `theme`, and the scheme goes on `<html>` as a `data-theme` attribute, `light` or `dark`, so your own CSS can use it too.

Put this script in your `index.html`'s `<head>`, so the page has the right scheme, and the toggle the right icon, before React loads, rather than flashing the other one:

```html
<script>
  (function () {
    var preference;
    try {
      preference = localStorage.getItem("theme");
    } catch (e) {}
    if (preference !== "light" && preference !== "dark") preference = "system";
    var root = document.documentElement;
    root.dataset.themePreference = preference;
    root.dataset.theme =
      preference === "system"
        ? matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : preference;
  })();
</script>
```

It's exported as a string, `colorSchemeScript`, from the same place, if your build can inline it.

### Dismissals

A `Banner` or `Callout` with an `id` can be dismissed, and the dismissal is kept in local storage, under `dismissed:<id>`.
On a page rendered ahead of time, add this script to the `<head>` too, so a dismissed one doesn't show for a moment before React loads:

```html
<script>
  (function () {
    var rules = "";
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var key = localStorage.key(i);
        if (key && key.indexOf("dismissed:") === 0) {
          rules += '[data-dismiss-id="' + CSS.escape(key.slice(10)) + '"]{display:none!important}';
        }
      }
    } catch (e) {}
    if (rules) {
      var style = document.createElement("style");
      style.textContent = rules;
      document.head.appendChild(style);
    }
  })();
</script>
```

It's exported as a string, `dismissedScript`, from `@determinate-systems/ui/dismissed`.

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
npm run format   # oxfmt (npm run format:fix to fix)
npm run lint     # oxlint (npm run lint:fix to fix)
npm run build    # the library and its types
npm test         # the stories, with axe
nix develop -c codespell src
```

[`AGENTS.md`](./AGENTS.md) has the rules for adding a component: how it should look, which pieces to build it from, and how to style it and write its stories.
