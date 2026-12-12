import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  FC,
  ReactNode,
} from "react";

import { control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  radii,
  scale,
  sizes,
  space,
} from "../theme/tokens.stylex";
import { gaps } from "../theme/layout";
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
      default: colors.card,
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
    paddingInline: space.xl,
    fontSize: fontSizes.lg,
  },
  // `rounded`: FlakeHub's navbar buttons, a radius that grows with the size.
  smRounded: { borderRadius: radii.xs },
  mdRounded: { borderRadius: radii.sm },
  lgRounded: { borderRadius: radii.md },

  // With an icon, the leading padding narrows by half a step (2px), so the
  // pair looks centred: an icon's glyph has a pixel or so of space of its
  // own, which a label's edge doesn't. A whole step put it against the edge.
  smIcon: { paddingInlineStart: `calc(${space.sm} - ${scale.unit} / 2)` },
  mdIcon: { paddingInlineStart: `calc(${space.md} - ${scale.unit} / 2)` },
  lgIcon: { paddingInlineStart: `calc(${space.xl} - ${scale.unit} / 2)` },

  icon: {
    display: "inline-flex",
    flexShrink: 0,
  },
});

/*
  A tone recolours a button to say what it does: a delete in `danger`, say.
  On `outline` and `ghost` it sets the text colour, and the border and the
  hover fill are tints of it (`currentColor`); on `primary` it's the fill,
  under white text, or dark text on the bright brand colours.
*/
const HOVER = ":hover:not(:disabled, [data-disabled])";

const tinted = stylex.create({
  outline: {
    borderColor: "color-mix(in srgb, currentColor 35%, transparent)",
    backgroundColor: {
      default: colors.card,
      [HOVER]: `color-mix(in srgb, currentColor 10%, ${colors.card})`,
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
  // The brand's colours. Yellow, orange and sky blue are bright, so their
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
type Size = "sm" | "md" | "lg";
type Shape = "pill" | "rounded";
type StatusTone = "info" | "success" | "highlight" | "warning" | "danger";
type Tone = "neutral" | StatusTone | BrandTone;

interface CommonProps {
  /** `outline` (the default), `primary` or `ghost`. */
  variant?: Variant;
  /**
   * `neutral` (the default); a status colour that says what the button
   * does: `info`, `success`, `highlight`, `warning` or `danger`; or a brand
   * colour, for a call to action on brand: `red`, `yellow`, `orange`,
   * `magenta`, `violet`, `skyBlue` or `oceanBlue`. (Rich blue is
   * `primary`'s own.)
   */
  tone?: Tone;
  /** `sm`, `md` (the default) or `lg`. */
  size?: Size;
  /**
   * `pill` (the default), fully rounded; or `rounded`, a rectangle with
   * rounded corners, as in FlakeHub's navbar.
   */
  shape?: Shape;
  /**
   * Before the label: an icon, or an `<img>` like the macOS package. It's
   * decoration, so give an `<img>` an empty `alt`.
   */
  icon?: ReactNode;
  children: ReactNode;
}

export type ButtonProps = CommonProps &
  (
    | ({ href?: undefined } & Omit<
        ButtonHTMLAttributes<HTMLButtonElement>,
        "className" | "style" | "children"
      >)
    | ({ href: string } & Omit<
        AnchorHTMLAttributes<HTMLAnchorElement>,
        "className" | "style" | "children"
      >)
  );

/**
 * A button, or with `href` a link that looks like one: a download, say,
 * or a page's call to action.
 */
const Button: FC<ButtonProps> = ({
  variant = "outline",
  tone = "neutral",
  size = "md",
  shape = "pill",
  icon,
  children,
  ...rest
}) => {
  const look = stylex.props(
    control.reset,
    transition.colors,
    focusRing.offset,
    styles.base,
    styles[variant],
    tone !== "neutral" &&
      (variant === "primary"
        ? solid[tone]
        : [
            variant === "outline" ? tinted.outline : tinted.ghost,
            tinted[tone],
          ]),
    styles[size],
    // Between the icon and the label: wider at the large size.
    gaps[size === "lg" ? "sm" : "xs"],
    shape === "rounded" && styles[`${size}Rounded`],
    icon !== undefined && styles[`${size}Icon`],
  );
  const content = (
    <>
      {icon !== undefined && (
        <span aria-hidden="true" {...stylex.props(styles.icon)}>
          {icon}
        </span>
      )}
      {children}
    </>
  );

  // A link stays an <a>: Base UI's Button is for buttons only.
  if (rest.href !== undefined) {
    const anchor = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a {...anchor} {...look}>
        {content}
      </a>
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
