"use client";

import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";
import { HiArrowUpRight } from "react-icons/hi2";

import { a11y, focusRing, transition } from "../theme/styles";
import { colors } from "../theme/tokens.stylex";
import { Anchor, type RouterLinkProps } from "./Anchor";

export {
  LinkProvider,
  type LinkProviderProps,
  type RouterLinkProps,
} from "./Anchor";
export { isSiblingHost, PHID_PARAM } from "./siblings";

const styles = stylex.create({
  link: {
    color: {
      default: colors.foreground,
      ":hover": colors.mutedForeground,
    },
    textDecorationLine: "underline",
    textDecorationThickness: "from-font",
    textUnderlineOffset: "0.125em",
    textDecorationColor: "currentColor",
  },
  hover: {
    textDecorationColor: {
      default: "transparent",
      ":hover": "currentColor",
    },
  },
  arrow: {
    display: "inline-block",
    width: "0.75em",
    height: "0.75em",
    marginInlineStart: "0.125em",
    color: colors.mutedForeground,
  },
});

export type LinkProps = Omit<RouterLinkProps, "className" | "style"> & {
  /** `always` (the default), or `hover` for a list of links, such as a footer's: never in a sentence. */
  underline?: "always" | "hover";
};

/**
 * A link, in the text's color and underlined. A path on the site goes
 * through `LinkProvider`'s router link, and a link to another Determinate
 * site carries the visitor's PostHog id. One that opens a new tab shows an
 * arrow and says so to screen readers.
 */
const Link: FC<LinkProps> = ({ underline = "always", children, ...props }) => (
  <Anchor
    {...props}
    {...stylex.props(
      transition.colors,
      focusRing.offset,
      styles.link,
      underline === "hover" ? styles.hover : null,
    )}
  >
    {children}
    {props.target === "_blank" ? (
      <>
        <HiArrowUpRight aria-hidden="true" {...stylex.props(styles.arrow)} />
        <span {...stylex.props(a11y.visuallyHidden)}>
          {" "}
          (opens in a new tab)
        </span>
      </>
    ) : null}
  </Anchor>
);

export default Link;
