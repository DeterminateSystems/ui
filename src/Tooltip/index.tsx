"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  isValidElement,
  useContext,
  useId,
  type FC,
  type ReactElement,
  type ReactNode,
} from "react";

import { focusRing } from "../theme/styles";
import {
  brand,
  colors,
  fontSizes,
  layers,
  lineHeights,
  motion,
  radii,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  positioner: {
    zIndex: layers.tooltip,
  },
  popup: {
    boxSizing: "border-box",
    maxWidth: "min(18rem, var(--available-width))",
    paddingBlock: space.xxs,
    paddingInline: space.xs,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.tooltipBorder,
    borderRadius: radii.sm,
    backgroundColor: colors.tooltip,
    color: brand.white,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.normal,
    overflowWrap: "break-word",
    transformOrigin: "var(--transform-origin)",
    transitionProperty: "opacity, transform",
    transitionDuration: motion.fast,
    opacity: {
      default: 1,
      ":is([data-starting-style], [data-ending-style])": 0,
    },
    transform: {
      default: "none",
      ":is([data-starting-style], [data-ending-style])": "scale(0.96)",
    },
  },
  // Text with more to say: a dotted rule under it, as an abbreviation has.
  text: {
    borderRadius: radii.xs,
    textDecorationLine: "underline",
    textDecorationStyle: "dotted",
    textDecorationColor: colors.mutedForeground,
    textUnderlineOffset: "0.2em",
    cursor: "help",
  },
});

const GroupDelay = createContext(300);

export interface TooltipProps {
  /** What it says: a few words. */
  content: ReactNode;
  /** `top` (the default), `bottom`, `left` or `right` of what it points at. */
  side?: "top" | "bottom" | "left" | "right";
  /**
   * How long the pointer rests before it shows, in milliseconds. Defaults to its
   * `Tooltip.Provider`'s, or 300.
   */
  delay?: number;
  /** Controlled: whether it shows, whatever the pointer and focus do. */
  open?: boolean;
  /** Shows nothing, leaving what it wraps as it is. */
  disabled?: boolean;
  /**
   * What it points at. A focusable element, like an icon `Button`, is the
   * trigger itself; text is wrapped to take focus, with a dotted rule under
   * it, so a keyboard reaches it too.
   */
  children: ReactNode;
}

/**
 * A few words about what's under the pointer or focus: what an icon button
 * does, the exact time behind "3 days ago". Not on touch, so don't put
 * anything there that can't be done without it.
 */
const Tooltip = ({
  content,
  side = "top",
  delay,
  open,
  disabled = false,
  children,
}: TooltipProps): ReactElement => {
  // Base UI has to be told what a controlled one points at.
  const triggerId = useId();
  const groupDelay = useContext(GroupDelay);

  if (disabled && !isValidElement(children)) {
    return <>{children}</>;
  }

  return (
    <BaseTooltip.Root
      open={open}
      triggerId={open === undefined ? undefined : triggerId}
      disabled={disabled}
    >
      <BaseTooltip.Trigger
        id={open === undefined ? undefined : triggerId}
        delay={delay ?? groupDelay}
        render={
          isValidElement(children) ? (
            children
          ) : (
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- so a keyboard can reach its tooltip
            <span tabIndex={0} {...stylex.props(focusRing.offset, styles.text)} />
          )
        }
      >
        {isValidElement(children) ? undefined : children}
      </BaseTooltip.Trigger>
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={6} {...stylex.props(styles.positioner)}>
          <BaseTooltip.Popup {...stylex.props(styles.popup)}>{content}</BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
};

export interface TooltipProviderProps {
  /** How long the pointer rests before the first shows. Defaults to 300. */
  delay?: number;
  children: ReactNode;
}

/**
 * Around a group of tooltips, like a toolbar's: once one has shown, the
 * next shows at once as the pointer moves on.
 */
const Provider: FC<TooltipProviderProps> = ({ delay = 300, children }) => (
  <GroupDelay value={delay}>
    <BaseTooltip.Provider delay={delay}>{children}</BaseTooltip.Provider>
  </GroupDelay>
);

Tooltip.Provider = Provider;

export default Tooltip;
