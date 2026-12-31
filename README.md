# Determinate UI

`@determinate-systems/ui` is Determinate Systems' React component library.

[Base UI](https://base-ui.com) provides standard accessibility-friendly UI behaviors for everything you can click, type into, or open, along with standard keyboard and screen reader behavior.
[StyleX](https://stylexjs.com) provides the styles.
The package ships them uncompiled, and your site compiles them along with its own, so your stylesheet holds only the components you use.

## What's in it

- **Layout:** `Stack` (a column), `Group` (a row), `Grid`, and `Container`, spaced on one scale, and `PageLayout`, a page's header, content, and footer, on the page's background, in a wide or a narrow width.
- **Components:** `Alert`, `Avatar`, `Banner`, `Brandmark`, `BusyIcon`, `CloseButton`, `CodeInline`, `ColorSchemeToggle`, `Combobox`, `ContactSalesModal`, `CopyButton`, `DropdownMenu`, `Kbd`, `LabeledRadioInput`, `LabeledTextArea`, `LabeledTextInput`, `Link`, `Logo`, `Navbar`, `OgImage`, `OnThisPage`, `SearchDialog`, `SideNav`, `Table`, and `Toast`.
- **Links:** `LinkProvider`, set once, sends every link in the library, `Link` and `Button`'s included, through a site's router, and carries the visitor's PostHog id to Determinate's other sites.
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

### Share images

`OgImage` is a page's Open Graph card, for satori to draw, with its fonts and size beside it.
In Next.js, a route handler returns it with `next/og`:

```tsx
import OgImage, { ogImageFonts, ogImageSize } from "@determinate-systems/ui/OgImage";
import { ImageResponse } from "next/og";

export const GET = () =>
  new ImageResponse(
    <OgImage
      title="Lorem ipsum dolor"
      description="Consectetur adipiscing elit."
      domain="example.com"
    />,
    { ...ogImageSize, fonts: ogImageFonts },
  );
```

It needs no StyleX, assets, or fonts of the site's own.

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

### Toasts

Toasts show only where a `Toaster` is.
Put one near your app's root, once, then raise a toast from anywhere with `toast`:

```tsx
import Toaster, { toast } from "@determinate-systems/ui/Toast";

<Toaster />;

toast.success("Saved");

try {
  await toast.promise(save(), {
    loading: "Saving…",
    success: "Saved",
    error: "Couldn't save",
  });
} catch {
  // The toast has said so; do anything else a failure needs here.
}
```

`toast.promise` returns the promise, which still rejects if it fails, so catch it.

`toast` has a call for each tone: `toast`, `toast.info`, `toast.success`, `toast.warning`, `toast.danger`, and `toast.loading`, which stays until it's updated or closed.

### Syntax highlighting

`CodeBlock` and `Highlight` color code as they render, with [Shiki](https://shiki.style)'s JavaScript engine, so there's no flash of plain text.
The languages are settled at build time: your bundle carries only the grammars your site lists, and none loads on demand.
Shell (`shell`, `bash`, `sh`, `zsh`), `console`, `nix`, `json`, `jsonc`, `yaml`, `toml`, and `diff` are built in.
Any other language shows as plain text until your site lists it in `determinate-ui.config.ts`, at its root:

```typescript
// determinate-ui.config.ts
import { defineConfig } from "@determinate-systems/ui/config";
import { rego } from "@determinate-systems/ui/langs";
import python from "@shikijs/langs/python";

export default defineConfig({ languages: [python, rego] });
```

Shiki's languages are in `@shikijs/langs`; Rego and netrc, which Shiki lacks, are in `@determinate-systems/ui/langs`.
Your bundles carry only the languages you list.

Your bundler reads the config with this package's plugin. With Vite:

```javascript
// vite.config.js
import determinateUI from "@determinate-systems/ui/vite";

export default defineConfig({
  plugins: [determinateUI(), stylex.vite(), react()],
});
```

With Next.js, on Turbopack or webpack:

```typescript
// next.config.ts
import { withDeterminateUI } from "@determinate-systems/ui/next";

export default withDeterminateUI({/* your Next.js config */});
```

Next looks for `determinate-ui.config.ts` where Next runs.
If you build from another directory, as with `next build apps/site`, pass your site's own: `withDeterminateUI(config, { root: import.meta.dirname })`.

The plugin is needed even without a config file, which leaves the built-in languages.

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
