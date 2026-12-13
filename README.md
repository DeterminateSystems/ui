# Determinate UI

`@determinate-systems/ui` is the React component library behind Determinate Systems' sites, such as [docs.determinate.systems](https://docs.determinate.systems) and [FlakeHub](https://flakehub.com) (and others in the future).

[Base UI](https://base-ui.com) provides standard accessibility-friendly UI behaviors for everything you can click, type into, or open, along with standard keyboard and screen reader behavior.
[StyleX](https://stylexjs.com) provides the styles.
The package ships them uncompiled, and your site compiles them along with its own, so your stylesheet holds only the components you use.

## What's in it

- **Layout:** `Stack` (a column), `Group` (a row), `Grid`, and `Container`, spaced on one scale, and `PageLayout`, a page's header, content, side panes, and footer, on the page's background.
- **Components:** `BusyIcon`, `CodeInline`, `ColorSchemeToggle`, `CopyButton`, `LabeledRadioInput`, and `LabeledTextInput`.
- **Root layout:** `RootLayout`, a Next.js app's `<html>`, with the fonts and dark mode.
- **Dark mode:** `ColorSchemeToggle`, with next-themes.

Storybook has every component with its options and examples, and pages for the theme's colors and fonts.
See [Development](#development) to run it.

## Usage

The library is for [Next.js](https://nextjs.org) sites using the App Router.
Install it:

```shell
npm install @determinate-systems/ui
```

### Compiling StyleX

The package ships its StyleX styles uncompiled, so your site compiles them along with its own.
Install StyleX's Babel and PostCSS plugins:

```shell
npm install @stylexjs/stylex
npm install --save-dev @stylexjs/babel-plugin @stylexjs/postcss-plugin
```

Have Next.js compile the package, and point StyleX's PostCSS plugin at it and at your own code:

```javascript
// next.config.mjs
export default { transpilePackages: ["@determinate-systems/ui"] };
```

```javascript
// babel.config.js
const stylex = [
  "@stylexjs/babel-plugin",
  {
    dev: process.env.NODE_ENV === "development",
    runtimeInjection: false,
    unstable_moduleResolution: { type: "commonJS", rootDir: __dirname },
  },
];

module.exports = { presets: ["next/babel"], plugins: [stylex] };
```

```javascript
// postcss.config.js
module.exports = {
  plugins: {
    "@stylexjs/postcss-plugin": {
      include: [
        "app/**/*.{js,jsx,ts,tsx}",
        "node_modules/@determinate-systems/ui/lib/**/*.js",
      ],
      // StyleX alone. `next/babel` would rewrite the tokens past what StyleX can read.
      babelConfig: {
        babelrc: false,
        configFile: false,
        parserOpts: { plugins: ["jsx", "typescript"] },
        plugins: [
          [
            "@stylexjs/babel-plugin",
            {
              runtimeInjection: false,
              unstable_moduleResolution: {
                type: "commonJS",
                rootDir: __dirname,
              },
            },
          ],
        ],
      },
    },
  },
};
```

Put StyleX's placeholder in a stylesheet of your own, `app/stylex.css`:

```css
@stylex;
```

Your `package.json` needs a [`browserslist`](https://github.com/browserslist/browserslist) of browsers with [`light-dark()`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark), as this one's is.
For older browsers, StyleX rewrites `light-dark()` to follow the system's setting, and dark mode ignores the reader's choice.

### The root layout

Use `RootLayout` in `app/layout.tsx`, and import the global stylesheet and your StyleX stylesheet there:

```tsx
// app/layout.tsx
import "@determinate-systems/ui/global.min.css";
import "./stylex.css";
import RootLayout from "@determinate-systems/ui/RootLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout>{children}</RootLayout>;
}
```

`RootLayout` renders `<html>` and `<body>`.
It loads the fonts, Work Sans and Fira Code, and sets the color scheme before the page paints.
The global stylesheet has the rest of what every page needs: a reset, Tailwind's [Preflight](https://tailwindcss.com/docs/preflight).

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

Components that need the browser are marked `"use client"`, so server components can use them too.

### Dark mode

Components follow your operating system's setting until the reader picks one with `ColorSchemeToggle`:

```tsx
import ColorSchemeToggle from "@determinate-systems/ui/ColorSchemeToggle";

<ColorSchemeToggle />;
```

It cycles through the system's setting, dark, and light.
`RootLayout` has [next-themes](https://github.com/pacocoursey/next-themes)'s `ThemeProvider` inside it, which keeps the choice in local storage under `theme`.
It also puts the scheme on `<html>` as a `data-theme` attribute, `light` or `dark`, which your own CSS can use.
`useTheme` is exported too.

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
