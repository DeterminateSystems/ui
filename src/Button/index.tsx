import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, FC, ReactNode } from "react";

import { Anchor } from "../Link";
import { gaps } from "../theme/layout";
import { control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  media,
  radii,
  scale,
  sizes,
  space,
} from "../theme/tokens.stylex";
import type { BrandTone } from "../theme/tones";

/*
  security.determinate.systems' buttons: pills, the type the page's own.
  `outline` is the everyday one, `primary` the one filled button a page
  gets, and `ghost` a quiet one among others.
*/
const styles = stylex.create({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radii.full,
    fontWeight: fontWeights.semibold,
    // Its own, not the page's: prose's looser leading makes the pill taller.
    lineHeight: lineHeights.normal,
    whiteSpace: "nowrap",
    textDecoration: "none",
    // Base UI marks a disabled button that stays focusable with
    // data-disabled rather than the attribute.
    cursor: {
      default: "pointer",
      ":is(:disabled, [data-disabled])": "not-allowed",
    },
    opacity: {
      default: 1,
      ":is(:disabled, [data-disabled])": 0.5,
    },
  },

  outline: {
    borderColor: colors.border,
    backgroundColor: {
      default: colors.control,
      ":hover:not(:disabled, [data-disabled])": colors.accent,
    },
    color: colors.foreground,
  },
  primary: {
    borderColor: "transparent",
    backgroundColor: {
      default: colors.primary,
      ":hover:not(:disabled, [data-disabled])": colors.primaryHover,
    },
    color: colors.primaryForeground,
  },
  ghost: {
    borderColor: "transparent",
    backgroundColor: {
      default: "transparent",
      ":hover:not(:disabled, [data-disabled])": colors.accent,
    },
    color: colors.foreground,
  },

  xs: {
    minHeight: sizes.controlXs,
    paddingInline: space.xs,
    fontSize: fontSizes.xs,
  },
  sm: {
    minHeight: sizes.controlSm,
    paddingInline: space.sm,
    fontSize: fontSizes.sm,
  },
  md: {
    minHeight: sizes.control,
    paddingInline: space.md,
    fontSize: fontSizes.base,
  },
  // The size for a page's main action: the install card's download.
  lg: {
    paddingBlock: space.sm,
    paddingInline: { default: space.lg, [media.sm]: space.xl },
    fontSize: { default: fontSizes.base, [media.sm]: fontSizes.lg },
  },
  // `rounded`: a radius that grows with the size.
  xsRounded: { borderRadius: radii.xs },
  smRounded: { borderRadius: radii.xs },
  mdRounded: { borderRadius: radii.sm },
  lgRounded: { borderRadius: radii.md },

  // With an icon, the leading padding narrows by half a step (2px), so the
  // pair looks centered: an icon's glyph has a pixel or so of space of its
  // own, which a label's edge doesn't. A whole step put it against the edge.
  xsIcon: { paddingInlineStart: `calc(${space.xs} - ${scale.unit} / 2)` },
  smIcon: { paddingInlineStart: `calc(${space.sm} - ${scale.unit} / 2)` },
  mdIcon: { paddingInlineStart: `calc(${space.md} - ${scale.unit} / 2)` },
  lgIcon: {
    paddingInlineStart: {
      default: `calc(${space.lg} - ${scale.unit} / 2)`,
      [media.sm]: `calc(${space.xl} - ${scale.unit} / 2)`,
    },
  },
  // The same, at the end, for an icon after the label.
  xsEndIcon: { paddingInlineEnd: `calc(${space.xs} - ${scale.unit} / 2)` },
  smEndIcon: { paddingInlineEnd: `calc(${space.sm} - ${scale.unit} / 2)` },
  mdEndIcon: { paddingInlineEnd: `calc(${space.md} - ${scale.unit} / 2)` },
  lgEndIcon: {
    paddingInlineEnd: {
      default: `calc(${space.lg} - ${scale.unit} / 2)`,
      [media.sm]: `calc(${space.xl} - ${scale.unit} / 2)`,
    },
  },

  // As wide as what it's in; the label wraps rather than overflowing.
  fullWidth: {
    width: "100%",
    whiteSpace: "normal",
    textAlign: "center",
    textWrap: "balance",
  },

  icon: {
    display: "inline-flex",
    flexShrink: 0,
  },

  // An icon alone: a square with rounded corners, the glyph sized to it.
  iconOnly: {
    flexShrink: 0,
    paddingInline: 0,
    borderRadius: radii.md,
  },
  // The hover's tint hugs the icon: a step around it, no more.
  xsSquare: {
    width: sizes.controlXs,
    height: sizes.controlXs,
    fontSize: sizes.iconSm,
    borderRadius: radii.sm,
  },
  smSquare: {
    width: sizes.controlSm,
    height: sizes.controlSm,
    fontSize: sizes.iconSm,
  },
  mdSquare: {
    width: sizes.control,
    height: sizes.control,
    fontSize: sizes.iconMd,
  },
  lgSquare: {
    width: sizes.input,
    height: sizes.input,
    fontSize: sizes.iconLg,
  },
  // A ghost icon is quieter until it's pointed at.
  ghostIcon: {
    color: {
      default: colors.mutedForeground,
      ":hover:not(:disabled, [data-disabled])": colors.foreground,
    },
  },
});

/*
  A tone recolors a button to say what it does: a delete in `danger`, say.
  On `outline` and `ghost` it sets the text color, and the border and the
  hover fill are tints of it (`currentColor`); on `primary` it's the fill,
  under white text, or dark text on the bright brand colors.
*/
const HOVER = ":hover:not(:disabled, [data-disabled])";

const tinted = stylex.create({
  outline: {
    borderColor: "color-mix(in srgb, currentColor 35%, transparent)",
    backgroundColor: {
      default: colors.control,
      [HOVER]: `color-mix(in srgb, currentColor 10%, ${colors.control})`,
    },
  },
  ghost: {
    backgroundColor: {
      default: "transparent",
      [HOVER]: "color-mix(in srgb, currentColor 10%, transparent)",
    },
  },
  info: { color: colors.info },
  success: { color: colors.success },
  highlight: { color: colors.highlight },
  warning: { color: colors.warning },
  danger: { color: colors.danger },
  red: { color: colors.red },
  yellow: { color: colors.yellow },
  orange: { color: colors.orange },
  magenta: { color: colors.magenta },
  violet: { color: colors.violet },
  skyBlue: { color: colors.skyBlue },
  oceanBlue: { color: colors.oceanBlue },
});

// Darker under the pointer, as `primary` is.
const solid = stylex.create({
  info: {
    backgroundColor: {
      default: colors.infoSolid,
      [HOVER]: `color-mix(in srgb, ${colors.infoSolid} 85%, black)`,
    },
  },
  success: {
    backgroundColor: {
      default: colors.successSolid,
      [HOVER]: `color-mix(in srgb, ${colors.successSolid} 85%, black)`,
    },
  },
  highlight: {
    backgroundColor: {
      default: colors.highlightSolid,
      [HOVER]: `color-mix(in srgb, ${colors.highlightSolid} 85%, black)`,
    },
  },
  warning: {
    backgroundColor: {
      default: colors.warningSolid,
      [HOVER]: `color-mix(in srgb, ${colors.warningSolid} 85%, black)`,
    },
  },
  danger: {
    backgroundColor: {
      default: colors.dangerSolid,
      [HOVER]: `color-mix(in srgb, ${colors.dangerSolid} 85%, black)`,
    },
  },
  // The brand's colors. Yellow, orange and sky blue are bright, so their
  // label is dark.
  red: {
    backgroundColor: {
      default: colors.redSolid,
      [HOVER]: `color-mix(in srgb, ${colors.redSolid} 85%, black)`,
    },
  },
  yellow: {
    backgroundColor: {
      default: colors.yellowSolid,
      [HOVER]: `color-mix(in srgb, ${colors.yellowSolid} 85%, black)`,
    },
    color: colors.onBright,
  },
  orange: {
    backgroundColor: {
      default: colors.orangeSolid,
      [HOVER]: `color-mix(in srgb, ${colors.orangeSolid} 85%, black)`,
    },
    color: colors.onBright,
  },
  magenta: {
    backgroundColor: {
      default: colors.magentaSolid,
      [HOVER]: `color-mix(in srgb, ${colors.magentaSolid} 85%, black)`,
    },
  },
  violet: {
    backgroundColor: {
      default: colors.violetSolid,
      [HOVER]: `color-mix(in srgb, ${colors.violetSolid} 85%, black)`,
    },
  },
  skyBlue: {
    backgroundColor: {
      default: colors.skyBlueSolid,
      [HOVER]: `color-mix(in srgb, ${colors.skyBlueSolid} 85%, black)`,
    },
    color: colors.onBright,
  },
  oceanBlue: {
    backgroundColor: {
      default: colors.oceanBlueSolid,
      [HOVER]: `color-mix(in srgb, ${colors.oceanBlueSolid} 85%, black)`,
    },
  },
});

type Variant = "outline" | "primary" | "ghost";
type Size = "xs" | "sm" | "md" | "lg";
type Shape = "pill" | "rounded";
type StatusTone = "info" | "success" | "highlight" | "warning" | "danger";
type Tone = "neutral" | StatusTone | BrandTone;

interface CommonProps {
  /** `outline` (the default), `primary` or `ghost`. */
  variant?: Variant;
  /**
   * `neutral` (the default); a status color that says what the button
   * does: `info`, `success`, `highlight`, `warning` or `danger`; or a brand
   * color, for a call to action on brand: `red`, `yellow`, `orange`,
   * `magenta`, `violet`, `skyBlue` or `oceanBlue`. (Rich blue is
   * `primary`'s own.)
   */
  tone?: Tone;
  /**
   * `xs`, for an icon alone in a tight place, its hover hugging the icon;
   * `sm`, `md` (the default) or `lg`.
   */
  size?: Size;
  /**
   * `pill` (the default), fully rounded; or `rounded`, a rectangle with
   * rounded corners.
   */
  shape?: Shape;
  /**
   * Before the label: an icon, or an `<img>` like the macOS package. It's
   * decoration, so give an `<img>` an empty `alt`.
   */
  icon?: ReactNode;
  /** After the label: an icon for where it goes, like a download's arrow. */
  endIcon?: ReactNode;
  /** Fill the width of what it's in, wrapping the label if it must. */
  fullWidth?: boolean;
  /** The label. Leave it out for an icon alone, and name it with `aria-label`. */
  children?: ReactNode;
}

export type ButtonProps = CommonProps &
  (
    | ({
        href?: undefined;
        /** Keeps focus on a button that turns disabled while it works: a form's submit, say. */
        focusableWhenDisabled?: boolean;
      } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "style" | "children">)
    | ({ href: string } & Omit<
        AnchorHTMLAttributes<HTMLAnchorElement>,
        "className" | "style" | "children"
      >)
  );

/** A tone's look, by variant: a solid fill on `primary`, a tint on the others. */
const toneLooks = {
  primary: (tone: Exclude<Tone, "neutral">) => solid[tone],
  outline: (tone: Exclude<Tone, "neutral">) => [tinted.outline, tinted[tone]],
  ghost: (tone: Exclude<Tone, "neutral">) => [tinted.ghost, tinted[tone]],
};

/** By size: the space between the icon and the label, wider at `lg`. */
const iconGaps = { xs: "xxs", sm: "xs", md: "xs", lg: "sm" } as const;

/** By shape and size: the corners. A pill's are the base style's. */
const corners = {
  pill: { xs: null, sm: null, md: null, lg: null },
  rounded: {
    xs: styles.xsRounded,
    sm: styles.smRounded,
    md: styles.mdRounded,
    lg: styles.lgRounded,
  },
} as const;

/** By size: a little less padding next to an icon than next to a label. */
const iconPaddings = {
  xs: styles.xsIcon,
  sm: styles.smIcon,
  md: styles.mdIcon,
  lg: styles.lgIcon,
} as const;
const endIconPaddings = {
  xs: styles.xsEndIcon,
  sm: styles.smEndIcon,
  md: styles.mdEndIcon,
  lg: styles.lgEndIcon,
} as const;
const squares = {
  xs: styles.xsSquare,
  sm: styles.smSquare,
  md: styles.mdSquare,
  lg: styles.lgSquare,
} as const;

/**
 * A button, or with `href` a link that looks like one: a download, say,
 * or a page's call to action. With an `icon` and no label, a square icon
 * button: a close, a menu.
 */
const Button: FC<ButtonProps> = ({
  variant = "outline",
  tone = "neutral",
  size = "md",
  shape = "pill",
  icon,
  endIcon,
  fullWidth = false,
  children,
  ...rest
}) => {
  const iconOnly =
    icon !== undefined && icon !== null && (children === undefined || children === null);
  const look = stylex.props(
    control.reset,
    transition.colors,
    focusRing.offset,
    styles.base,
    styles[variant],
    // Neutral is the variant's own look.
    tone === "neutral" ? null : toneLooks[variant](tone),
    styles[size],
    gaps[iconGaps[size]],
    corners[shape][size],
    icon && !iconOnly ? iconPaddings[size] : null,
    endIcon ? endIconPaddings[size] : null,
    fullWidth ? styles.fullWidth : null,
    iconOnly ? [styles.iconOnly, squares[size]] : null,
    iconOnly && variant === "ghost" && tone === "neutral" ? styles.ghostIcon : null,
  );
  const content = (
    <>
      {icon ? (
        <span aria-hidden="true" {...stylex.props(styles.icon)}>
          {icon}
        </span>
      ) : null}
      {children}
      {endIcon ? (
        <span aria-hidden="true" {...stylex.props(styles.icon)}>
          {endIcon}
        </span>
      ) : null}
    </>
  );

  // A link stays an <a>: Base UI's Button is for buttons only.
  if (rest.href !== undefined) {
    const anchor = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <Anchor {...anchor} href={rest.href} {...look}>
        {content}
      </Anchor>
    );
  }

  const button = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <BaseButton type="button" {...button} {...look}>
      {content}
    </BaseButton>
  );
};

export default Button;
