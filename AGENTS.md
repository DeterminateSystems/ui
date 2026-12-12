# AGENTS.md

`@determinate-systems/ui` is Determinate Systems' React component library. Its components are used on sites like docs.determinate.systems and FlakeHub. These are the rules for adding to it.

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

- **Write every style in [StyleX](https://stylexjs.com).** No CSS files, no SCSS, no inline `style` props. The CSS reset, `src/styles/reset.css`, is the one stylesheet of its own. The one exception to the rest is a value that only exists at runtime, such as a color that comes from data.
- **Take values from the theme. Don't hard-code them.**
  - `src/theme/tokens.stylex.ts` holds the tokens: `colors`, `space`, `radii`, `fontSizes` and the like, plus the `brand` palette.
  - Spacing, sizes and radii are steps of one unit, `scale.unit` (0.25rem), as Tailwind's are. A new one is a token, added in that file with `step(n)`, not a length. Type sizes and content widths are their own.
  - A color prop is a `tone`: a status (`info`, `success`, `highlight`, `warning`, `danger`) or a brand color from `BRAND_TONES` in `src/theme/tones.ts`. Each tone has a text color (`colors.orange`) and a solid one (`colors.orangeSolid`), both shaded for 4.5:1.
  - `src/theme/styles.ts` holds the shared styles: `surface`, `transition`, `focusRing`, `control` and `a11y`. Compose these first in `stylex.props(...)`, then add the component's own styles.
- **Lay out with the layout components.** Space children with `Stack` (a column), `Group` (a row) and `Grid` (columns), and center a page with `Container`. Don't write `display: flex` and a `gap` by hand.
  - A part adds its own padding or border through the layout's `xstyle` prop: `<Stack gap="xs" xstyle={styles.header}>`.
  - Where a layout can't be the element, such as Base UI's own, compose `gaps` from `src/theme/layout.ts`, so the gap still comes from the scale.
  - A list laid out as one is `as="ul"`. The layout keeps it a list to screen readers.
- **Dark mode comes from the tokens.** Colors are `light-dark()` values, so components don't need their own dark-mode styles.
- **Inherit fonts.** Components don't set `font-family`, except `fonts.mono` for code and code-like text, such as a file name. A button resets with `control.reset`, which inherits the page's font.
- **Inherit the background** when it would just be the page's black or white. `PageLayout` sets the page's background, and nothing else sets it. Set a background only when it's a different color, such as a card in dark mode, a code well or a filled button.

## Components

- **Break every component into reusable subcomponents,** so the same thing always looks and behaves the same way.
  - Build compound components, one root with named parts, the way Base UI's `Field.Root` / `Field.Label` / `Field.Control` are, rather than one component with many props.
  - Build specific components from general ones. For example, `PageLayout` is a `Stack`, a `Container`, and a `Group`. It isn't a one-off.
  - Before writing new markup or styles, check whether an existing component or shared style already does the job.
- Each component lives in `src/<Name>/index.tsx`, with its stories in `src/<Name>/<Name>.stories.tsx`. Export it, and its prop types, from `src/index.ts`.
- New runtime dependencies go in `rollup.config.mjs`'s externals.

## Stories and checks

- **Give every component stories.** The story tests run every story with [axe](https://github.com/dequelabs/axe-core), and an accessibility violation fails the build. A story with `play` tests the behavior.
- **Build stories from the story helpers,** in `src/stories/`: `withWidth`, `Text`, `Heading`, `Checklist`, `Placeholder` and the like, with the layout components. Don't write markup and inline styles in a story. The helpers aren't part of the library and have no stories of their own.
- **Don't duplicate stories.** Don't leave an autodocs Docs page next to a story that already shows the same thing. Gallery-only story files get `tags: ["!autodocs"]`.
- **Run all of these before committing:**

  ```sh
  npm run format          # Prettier
  npm run build           # library build and types
  npm test                # story tests, with axe, in the dev shell's Chromium
  nix develop -c codespell src
  ```

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
