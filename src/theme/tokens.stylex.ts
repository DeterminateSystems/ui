import * as stylex from "@stylexjs/stylex";

/*
  Every token is a CSS variable (`defineVars`), so `stylex.createTheme` can
  override it. Colors are `light-dark()` pairs, switched by the inherited
  `color-scheme` (see `src/color-scheme.ts`). Values follow
  security.determinate.systems.
*/

const palette = {
  white: "#ffffff",
  // One hue throughout, violet, and never a strong one.
  gray25: "#fcfcfd",
  gray50: "#f8f8fa",
  gray100: "#f1f1f4",
  gray200: "#e4e4ea",
  gray300: "#d0d0da",
  gray600: "#565664",
  gray900: "#13131a",
  darkPage: "#0b0b10",
  darkSurface1: "#13131a",
  darkSurface2: "#1c1c26",
  darkSurface3: "#252530",
  darkBorder: "#2d2d39",
  darkBorderStrong: "#424251",
  grayLight: "#b5b6c1",
} as const;

/** The Determinate brand palette, the same in both schemes. */
export const brand = stylex.defineConsts({
  red: "#ec2c5b",
  yellow: "#faa61a",
  orange: "#ea741f",
  magenta: "#cd1e88",
  violet: "#8b2cbf",
  skyBlue: "#1e9fd9",
  oceanBlue: "#086bb5",
  richBlue: "#0d4d9c",
  darkBlue: "#1f1953",
  light: "#ededef",
  gray: "#545454",
  black: "#231f20",
  veryBlack: "oklch(0.13 0.028 261.692)",
  white: "#ffffff",
});

/**
 * Each breakpoint and up. For a value that changes at more than one, use
 * `mediaSteps`: StyleX doesn't keep overlapping queries in order.
 */
export const media = stylex.defineConsts({
  sm: "@media (min-width: 40rem)",
  md: "@media (min-width: 48rem)",
  lg: "@media (min-width: 64rem)",
  xl: "@media (min-width: 80rem)",
});

/** The breakpoints as ranges of the viewport's width, which don't overlap. */
export const mediaSteps = stylex.defineConsts({
  sm: "@media (40rem <= width < 48rem)",
  md: "@media (48rem <= width < 64rem)",
  lg: "@media (64rem <= width < 80rem)",
  xl: "@media (width >= 80rem)",
});

/**
 * The breakpoints as ranges of the nearest container's width. They don't
 * overlap, as StyleX doesn't keep overlapping queries in order.
 */
export const steps = stylex.defineConsts({
  sm: "@container (40rem <= width < 48rem)",
  md: "@container (48rem <= width < 64rem)",
  lg: "@container (64rem <= width < 80rem)",
  xl: "@container (width >= 80rem)",
});

/**
 * What sits over the page, lowest first: `behind`, for decoration under
 * its own container's contents, then a sticky header, then popovers
 * and menus, then modals, then toasts, which stay above a modal. Every
 * `zIndex` comes from here; a new layer goes in this order, not between
 * numbers picked by hand.
 */
export const layers = stylex.defineConsts({
  behind: "-1",
  sticky: "30",
  popover: "40",
  modal: "50",
  toast: "60",
});

export const colors = stylex.defineVars({
  background: `light-dark(${palette.white}, ${palette.darkPage})`,
  foreground: `light-dark(${palette.gray900}, ${palette.white})`,
  /** A well, like inline code. */
  muted: `light-dark(${palette.gray50}, ${palette.darkSurface2})`,
  /** A code block's well: a touch off the page, either way. */
  codeWell: `light-dark(${palette.gray25}, ${palette.darkSurface1})`,
  mutedForeground: `light-dark(${palette.gray600}, ${palette.grayLight})`,
  /** An empty field's hint: a step quieter than muted text. */
  placeholder: "light-dark(#737382, #818190)",
  /** Between `foreground` and `mutedForeground`, like an outline's sections. */
  softForeground: `light-dark(#32323e, ${palette.gray200})`,
  /**
   * A hovered quiet control. Translucent, so it shows on whatever is behind
   * the control, a well or a tinted footer as much as the page: about
   * `gray100` on white, and `darkSurface3` on the dark page.
   */
  accent: "light-dark(rgb(5 5 68 / 6%), rgb(174 174 228 / 16%))",
  border: `light-dark(${palette.gray200}, ${palette.darkBorder})`,
  borderHover: `light-dark(${palette.gray300}, ${palette.darkBorderStrong})`,
  card: `light-dark(${palette.white}, ${palette.darkSurface1})`,
  /** An outline button's fill: a step off the page in light, a card's in dark. */
  control: `light-dark(${palette.gray50}, ${palette.darkSurface1})`,
  /** The logo's name in color: the brand's dark blue, white on the dark page. */
  wordmark: `light-dark(${brand.darkBlue}, ${palette.white})`,
  link: `light-dark(${brand.richBlue}, ${brand.skyBlue})`,

  /** The one loud control. */
  primary: brand.richBlue,
  primaryHover: brand.oceanBlue,
  primaryForeground: palette.white,

  // Status text, 4.5:1 or better on its scheme's surfaces.
  info: "light-dark(#0a5cad, #70b8ff)",
  success: "light-dark(#11663f, #3dd68c)",
  highlight: "light-dark(#5b45ab, #baa7ff)",
  warning: "light-dark(#834d00, #ffca16)",
  danger: "light-dark(#b0242a, #ff9592)",

  // The same, solid, under white text: 6.5:1 or better.
  infoSolid: "#0a5cad",
  successSolid: "#11663f",
  highlightSolid: "#5b45ab",
  warningSolid: "#834d00",
  dangerSolid: "#b0242a",

  /** The brand's mark on what's current: magenta, shaded as text, and gold in the dark. */
  mark: `light-dark(#c31c81, ${brand.yellow})`,

  // Brand tones as text, darkened or lightened to 4.5:1 on the surfaces.
  red: "light-dark(#c9254d, #ee4770)",
  yellow: `light-dark(#91600f, ${brand.yellow})`,
  orange: `light-dark(#a85416, ${brand.orange})`,
  magenta: "light-dark(#c31c81, #da56a6)",
  violet: `light-dark(${brand.violet}, #af6dd3)`,
  skyBlue: `light-dark(#16729c, ${brand.skyBlue})`,
  oceanBlue: `light-dark(${brand.oceanBlue}, #438fc7)`,

  // And solid. Yellow, orange, and sky blue are too light for white text.
  redSolid: "#de2956",
  yellowSolid: brand.yellow,
  orangeSolid: brand.orange,
  magentaSolid: brand.magenta,
  violetSolid: brand.violet,
  skyBlueSolid: brand.skyBlue,
  oceanBlueSolid: brand.oceanBlue,
  onBright: palette.gray900,

  /** Dims the page behind a modal. */
  overlay: "light-dark(rgb(19 19 26 / 40%), rgb(0 0 0 / 60%))",

  /** A terminal window's controls. */
  windowClose: "#ff5f57",
  windowMinimize: "#febc2e",
  windowZoom: "#28c840",

  /** The focus outline, 3:1 or better on its scheme's surfaces. */
  ring: `light-dark(${brand.oceanBlue}, ${brand.skyBlue})`,
});

/** The brand's colors mixed, for the hexagons behind a visual (`Backdrop`). */
export const backdrops = stylex.defineVars({
  violetGround: `color-mix(in oklab, ${brand.violet}, ${brand.darkBlue} 45%)`,
  violetLight: `color-mix(in oklab, ${brand.violet}, ${palette.white} 35%)`,
  orangeGround: `color-mix(in oklab, ${brand.orange}, ${brand.red} 45%)`,
  /** The page, tinted. */
  blueTint: `light-dark(color-mix(in oklab, ${brand.skyBlue} 13%, ${palette.white}), color-mix(in srgb, ${brand.skyBlue} 22%, ${colors.background}))`,
  violetTint: `light-dark(color-mix(in oklab, ${brand.violet} 11%, ${palette.white}), color-mix(in srgb, ${brand.violet} 30%, ${colors.background}))`,
  orangeTint: `light-dark(color-mix(in oklab, ${brand.yellow} 18%, ${palette.white}), color-mix(in srgb, ${brand.orange} 22%, ${colors.background}))`,
});

/** Code's colors, 4.5:1 or better on the code well (`colors.codeWell`) and on a highlighted line. */
export const syntax = stylex.defineVars({
  plain: `light-dark(${palette.gray900}, ${palette.white})`,
  comment: `light-dark(${palette.gray600}, ${palette.grayLight})`,
  /** A shell command's bare arguments. */
  argument: "light-dark(#3e3e4b, #d4d4de)",
  keyword: "light-dark(#b41a78, #f06bb8)",
  function: "light-dark(#0866ac, #1e9fd9)",
  string: "light-dark(#a3490b, #f39a4d)",
  /** Numbers, constants, and a command's flags. */
  constant: "light-dark(#8b2cbf, #b57ae0)",
  /** Variables, attributes, and keys. */
  variable: "light-dark(#0d4d9c, #6fa8ee)",
  inserted: "light-dark(#11663f, #3dd68c)",
  deleted: "light-dark(#b0242a, #ff9592)",
});

/** Named, not shipped: the page loads the fonts (see the README). */
export const fonts = stylex.defineVars({
  sans: '"Work Sans Variable", "Work Sans", ui-sans-serif, system-ui, sans-serif',
  mono: '"Fira Code Variable", "Fira Code", "Fira Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
});

export const fontSizes = stylex.defineVars({
  xs: "0.75rem",
  sm: "0.875rem",
  /** A docs sidebar's rows. */
  md: "0.9375rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  xxl: "1.5rem",
  display: "2rem",
  /** A section's title on a landing page. */
  section: "clamp(1.75rem, 1.25rem + 1.75vw, 2.5rem)",
  /** A page's title in a hero, by the width of the screen. */
  hero: "clamp(2.25rem, 1.5rem + 3.25vw, 4rem)",
  /** Relative, to follow the surrounding text. */
  inlineCode: "0.875em",
});

export const fontWeights = stylex.defineVars({
  light: "300",
  medium: "500",
  semibold: "600",
});

export const lineHeights = stylex.defineVars({
  tight: "1.3",
  normal: "1.5",
  relaxed: "1.625",
});

/**
 * Long-form text's own scale, for `Prose`: in `em`, so it follows the size
 * the text is set at. Each heading's space above is in its own `em`.
 */
export const prose = stylex.defineVars({
  /** Between paragraphs, lists, tables and blocks. */
  flow: "1.25em",
  /** Between a list's items. */
  item: "0.5em",
  /** A list's indent. */
  indent: "1.5em",
  h1: "1.875em",
  h2: "1.5em",
  h3: "1.25em",
  h4: "1em",
  /** Space above, as twice the flow (48px at 16px). */
  h2Above: "2em",
  /** 32px at 16px. */
  h3Above: "1.6em",
  /** 24px at 16px. */
  h4Above: "1.5em",
  /** Code, a table's cells, a caption: a step down from the text. */
  small: "0.875em",
  /** A quote's padding, above and below, and beside. */
  quoteBlock: "0.75em",
  quoteInline: "1.25em",
  /** A table cell's padding, above and below, and beside. */
  cellBlock: "0.5em",
  cellInline: "0.75em",
  /** Between a quote or figure and its caption. */
  caption: "0.5em",
});

/** Spacing, sizes, and radii are steps of this unit. */
export const scale = stylex.defineVars({
  unit: "0.25rem",
});

/** `step(4)` is 1rem. */
const step = (n: number) => `calc(${scale.unit} * ${n})`;

/** Each `space` token's count of steps, for the tokens worked out from them. */
const spaceSteps = {
  xxs: 1,
  xs: 2,
  sm: 3,
  md: 4,
  lg: 6,
  xl: 8,
  "2xl": 10,
  "3xl": 12,
  "4xl": 16,
  "5xl": 20,
  "6xl": 24,
} as const;

export const space = stylex.defineVars({
  xxs: step(spaceSteps.xxs),
  xs: step(spaceSteps.xs),
  sm: step(spaceSteps.sm),
  md: step(spaceSteps.md),
  lg: step(spaceSteps.lg),
  xl: step(spaceSteps.xl),
  "2xl": step(spaceSteps["2xl"]),
  "3xl": step(spaceSteps["3xl"]),
  "4xl": step(spaceSteps["4xl"]),
  "5xl": step(spaceSteps["5xl"]),
  "6xl": step(spaceSteps["6xl"]),
  /** Around a hero. */
  "7xl": step(32),
  "8xl": step(40),
  /** Pulls a part outward, past its container's padding. */
  "-xxs": step(-spaceSteps.xxs),
  "-xs": step(-spaceSteps.xs),
});

/** The count of steps in each size that other tokens are worked out from. */
const sizeSteps = {
  cardIcon: 12,
  controlSm: 8,
  iconSm: 4,
} as const;

/** A regular hexagon's width to its height, standing on a point, as the brandmark's do. */
const hexagonRatio = Math.sqrt(3) / 2;

export const sizes = stylex.defineVars({
  control: step(9),
  cardIcon: step(sizeSteps.cardIcon),
  /** The width of a hexagon as tall as `cardIcon`. */
  cardIconHexagon: step(sizeSteps.cardIcon * hexagonRatio),
  /** A terminal window's control dots. */
  dot: step(2),
  controlSm: step(sizeSteps.controlSm),
  /** An icon button in a tight place: a modal's close, beside its title. */
  controlXs: step(6),
  /** A badge's height, beside text and beside a heading. */
  badgeSm: step(5),
  badge: step(6),
  iconXs: step(3.5),
  iconSm: step(sizeSteps.iconSm),
  iconMd: step(4.5),
  iconLg: step(6),
  iconXl: step(8),
  busySm: step(4),
  busyMd: step(8),
  busyLg: step(12),
  brandmarkSm: step(5),
  brandmarkMd: step(6),
  brandmarkLg: step(8),
  brandmarkXl: step(12),
  logoSm: step(6),
  logoMd: step(8),
  logoLg: step(11),
  logoVerticalSm: step(16),
  logoVerticalMd: step(24),
  logoVerticalLg: step(32),
  input: step(10),
  textArea: step(24),
  /** A person's or an organization's picture, from beside a line of text up to a profile's. */
  avatarXs: step(5),
  avatarSm: step(8),
  avatarMd: step(10),
  avatarLg: step(14),
  avatarXl: step(20),
  avatar2xl: step(40),
  containerSm: "40rem",
  containerMd: "48rem",
  containerLg: "64rem",
  containerXl: "80rem",
  container2xl: "90rem",
  modalSm: "24rem",
  modalMd: "30rem",
  modalLg: "36rem",
  cardMax: "48rem",
  /** The navbar's height, as security.determinate.systems' is. */
  navbar: step(18),
  /** A `SideNav` caret button: `controlSm` less `xxs`, and the room either side of its icon. */
  caretButton: step(sizeSteps.controlSm - spaceSteps.xxs),
  caretButtonInset: step((sizeSteps.controlSm - spaceSteps.xxs - sizeSteps.iconSm) / 2),
  /** The room above and below a link in `OnThisPage`. */
  onThisPageLink: step(0.5),
  /** How narrow a menu may get: wide enough for "Settings", and a badge. */
  menuMin: step(48),
  toast: "22.5rem",
});

export const radii = stylex.defineVars({
  xs: step(1),
  sm: step(1.5),
  md: step(2),
  lg: step(3),
  xl: step(4),
  full: "9999px",
});

export const motion = stylex.defineVars({
  duration: {
    default: "300ms",
    "@media (prefers-reduced-motion: reduce)": "0s",
  },
  easing: "cubic-bezier(0.4, 0, 0.2, 1)",
  /** Something small settling, like a toast's height. */
  fast: {
    default: "150ms",
    "@media (prefers-reduced-motion: reduce)": "0s",
  },
  /** Something crossing the page, like a toast. */
  slow: {
    default: "500ms",
    "@media (prefers-reduced-motion: reduce)": "0s",
  },
  /** Quick to start and slow to settle, for what slides in. */
  easeOut: "cubic-bezier(0.22, 1, 0.36, 1)",
  /** One round of a loop, like `BusyIcon`'s. */
  loop: {
    default: "0.5s",
    "@media (prefers-reduced-motion: reduce)": "0s",
  },
  /** A loop's slow fade, when motion is reduced. */
  calm: "2s",
});
