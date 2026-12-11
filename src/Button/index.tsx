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
  sizes,
  space,
} from "../theme/tokens.stylex";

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
    gap: space.xs,
    minHeight: sizes.controlSm,
    paddingInline: space.sm,
    fontSize: fontSizes.sm,
  },
  md: {
    gap: space.xs,
    minHeight: sizes.control,
    paddingInline: space.md,
    fontSize: fontSizes.base,
  },
  // The size for a page's main action: the install card's download.
  lg: {
    gap: space.sm,
    paddingBlock: space.sm,
    paddingInline: space.xl,
    fontSize: fontSizes.lg,
  },
  // With an icon, the leading padding narrows, so the pair looks centred.
  smIcon: { paddingInlineStart: space.xs },
  mdIcon: { paddingInlineStart: space.sm },
  lgIcon: { paddingInlineStart: space.lg },

  icon: {
    display: "inline-flex",
    flexShrink: 0,
  },
});

type Variant = "outline" | "primary" | "ghost";
type Size = "sm" | "md" | "lg";

interface CommonProps {
  /** `outline` (the default), `primary` or `ghost`. */
  variant?: Variant;
  /** `sm`, `md` (the default) or `lg`. */
  size?: Size;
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
  size = "md",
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
    styles[size],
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
