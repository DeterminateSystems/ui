# AGENTS.md

`@determinate-systems/ui` is Determinate Systems' React component library. These are the rules for adding to it.

## Look and feel

The look is simple and clean but technical. It should never look generic or machine-made.

- **Styling:** take it from developer-tool sites that manage both clean and technical:
  - [Supabase](https://supabase.com)
  - [Cloudflare](https://cloudflare.com)
  - [Vercel](https://vercel.com)
  - [Prisma](https://prisma.io)
  - [Linear](https://linear.app)
  - [Railway](https://railway.com)
- **Brand:** our own site, [security.determinate.systems](https://security.determinate.systems), is the reference for the brand. That means thin borders, large radii, no shadows, and color used sparingly.
- **Starting a new component:** first look at how established libraries build it, then make it ours. Look at what parts they split it into, what props and variants they offer, and how they name things. Start with these:
  - [shadcn/ui](https://ui.shadcn.com) and [Mantine](https://mantine.dev), the main baselines.
  - [Radix Themes](https://www.radix-ui.com/themes)
  - [Vercel's Geist](https://vercel.com/geist)
  - [Park UI](https://park-ui.com)
  - [Chakra UI](https://chakra-ui.com)

## Behavior and accessibility

[Base UI](https://base-ui.com) (`@base-ui/react`) provides all interactivity and accessibility behavior. This covers anything a user can click, type into, focus, open or close: buttons, tabs, menus, dialogs, tooltips and the like. Don't hand-roll keyboard handling, focus management or ARIA state that Base UI already provides.

Links are the exception. A link stays a real `<a>`. Base UI has no link primitive, and an `<a>` is the right element for one.

## Styles

- **Write every style in [StyleX](https://stylexjs.com).** No CSS files, no SCSS, no inline `style` props. The one exception is a value that only exists at runtime, such as a color that comes from data.
- **Only what every page needs goes in the global stylesheet,** `global.min.css`, which is the reset, `src/styles/reset.css`. Everything else lives in the components.
- **The package ships StyleX uncompiled,** and each site compiles it. Keep every `stylex.create`, `defineVars`, and `defineConsts` bound to a name, and tokens in `.stylex.ts` files, as StyleX requires.
- **Take values from the theme. Don't hard-code them.**
  - `src/theme/tokens.stylex.ts` holds the tokens: `colors`, `space`, `radii`, `fontSizes` and the like, plus the `brand` palette.
  - Spacing, sizes and radii are steps of one unit, `scale.unit` (0.25rem), as Tailwind's are. A new one is a token, added in that file with `step(n)`, not a length. Type sizes and content widths are their own.
  - `src/theme/styles.ts` holds the shared styles: `transition`, `focusRing`, `control` and `a11y`. Compose these first in `stylex.props(...)`, then add the component's own styles.
- **Lay out with the layout components.** Space children with `Stack` (a column), `Group` (a row) and `Grid` (columns), and center a page with `Container`. Don't write `display: flex` and a `gap` by hand.
  - Components take variants, not styles. A part that needs its own padding or border is its own element, with a layout inside it.
  - Where a layout can't be the element, such as Base UI's own, compose `gaps` from `src/theme/layout.ts`, so the gap still comes from the scale.
  - A list laid out as one is `as="ul"`. The layout keeps it a list to screen readers.
- **Stack with `layers`.** Every `zIndex` comes from `layers` in `src/theme/tokens.stylex.ts`: sticky, then popover, then modal, then toast. A new layer goes into that order there, never as a number in a component.
- **Dark mode comes from the tokens.** Colors are `light-dark()` values, so components don't need their own dark-mode styles.
- **Inherit fonts.** Components don't set `font-family`, except `fonts.mono` for code and code-like text, such as a file name. A button resets with `control.reset`, which inherits the page's font.
- **Inherit the background** when it would just be the page's black or white. `PageLayout` sets the page's background, and nothing else sets it. Cards inherit it too. Set a background only when it's a different color, such as a code well or a filled button, or when it floats over the page, as a modal does.

## Atomic design

The library is organized by [atomic design](https://atomicdesign.bradfrost.com). Every component has a level, from smallest to largest:

- **Tokens:** the theme's values, in `src/theme/`, with a page each for colors and fonts.
- **Atoms:** one thing that can't be split further: `Button`, `Badge`, `Logo`.
- **Molecules:** a few atoms working as one: `CopyButton`, `LabeledTextInput`, `Tabs`, `Card`, a modal.
- **Organisms:** a whole section of a page: `CodeBlock`, a navbar, a contact form.
- **Templates:** a page's frame, with no content of its own: `PageLayout`.
- **Pages:** a template filled with sample content, to see the components together: `LandingPage`. They're examples, for Storybook alone, in `src/pages/`, and never exported. The pages that ship are the sites' own.

The layout components (`Stack`, `Group`, `Grid`, `Container`) sit apart from the levels, under `Layout`, because every level uses them. They count as atoms, so any component can build on them, and `Layout` sorts between `Atoms` and `Molecules`.

- **A story's title is `{Levels}/{Name}`,** with the level plural and nothing nested under it: `title: "Molecules/CopyButton"`. The sidebar groups by the plural, and a Docs page's heading and the browser tab show the level singular, `Molecule/CopyButton`. The levels sort alphabetically in order of size, so Storybook and Chromatic both list them smallest first.
- **A component only builds on its own level or smaller ones.** An atom never imports a molecule.
- **The parts of a compound component share its level.** `Card.Title` is a molecule with `Card`.
- **The level is in the title, not the folder.** Components stay in `src/<Name>/`.
- **Stories use lorem ipsum,** except for the organisms that carry our own copy and go straight into our sites, like `InstallCTA`.

## Components

- **Break every component into reusable subcomponents,** so the same thing always looks and behaves the same way.
  - Build compound components, one root with named parts, the way Base UI's `Field.Root` / `Field.Label` / `Field.Control` are, rather than one component with many props.
  - Build specific components from general ones. For example, `PageLayout` puts its content in a `Container` and a `Stack`. It isn't a one-off.
  - Before writing new markup or styles, check whether an existing component or shared style already does the job.
- **Icons are [Heroicons](https://heroicons.com),** from `react-icons/hi2`. Brand logos, which Heroicons doesn't have, come from Font Awesome (`fa6`) or Simple Icons (`si`).
- **An icon button is a `Button`** with an `icon` and no label, named with `aria-label`: a close, a menu, a clear. Don't style a square button by hand.
- **Render conditionally with a ternary,** `{footer ? <footer>{footer}</footer> : null}`, not `&&`, as [React's docs](https://react.dev/learn/conditional-rendering) recommend: `{count && …}` renders a stray `0` when `count` is 0.
- Each component lives in `src/<Name>/index.tsx`, with its stories in `src/<Name>/<Name>.stories.tsx`. Export it, and its prop types, from `src/index.ts`.
- **Sites render in the browser today, and may use server components later.** Start a component with `"use client"` when it uses hooks or event handlers, or passes a function to a Base UI part. Leave it off otherwise.
- New runtime dependencies go in `rollup.config.mjs`'s externals.

## Stories and checks

- **Give every component stories.** The story tests run every story with [axe](https://github.com/dequelabs/axe-core), and an accessibility violation fails the build. A story with `play` tests the behavior.
- **Build stories from the story helpers,** in `src/stories/`: `withWidth`, `Text`, `Heading`, `Checklist`, `Placeholder` and the like, with the layout components. Don't write markup and inline styles in a story. The helpers aren't part of the library and have no stories of their own.
- **Give Chromatic's reviewers something to see.** Chromatic captures each story as its `play` leaves it, in light, dark, and on a phone.
  - Hide a story that's only a trigger until it's clicked, or that ends closed: `parameters: { chromatic: { disableSnapshot: true } }`. It still runs as a test.
  - Give anything that opens, such as a toast, a menu, a tooltip, or a modal, a story with it already open, named for the one it opens: "Tones, open". Use `defaultOpen` or `open`, or a `play` that opens it and stops there.
- **Don't duplicate stories.** Don't leave an autodocs Docs page next to a story that already shows the same thing. Gallery-only story files get `tags: ["!autodocs"]`.
- **Link the deploy preview in every pull request.** Under "Deploy previews" in its description, list the stories to look at, the open ones included, and check that each link works: `https://deploy-preview-<PR>--determinate-ui.netlify.app/?path=/story/<story-id>`. With no story to show, say so.
- **Run all of these before committing:**

  ```sh
  npm run format          # oxfmt (npm run format:fix to fix)
  npm run lint            # oxlint (npm run lint:fix to fix)
  npm run build           # library build and types
  npm test                # story tests, with axe, in the dev shell's Chromium
  nix develop -c codespell src
  ```
