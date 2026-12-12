import * as stylex from "@stylexjs/stylex";
import { useId, type FC } from "react";

import { motion, sizes } from "../theme/tokens.stylex";

/*
  Determinate's mark: three overlapping hexagons, orange, blue and magenta.
  Its gradients are its own, in either color scheme. The shapes are the
  logo's, from the earlier `determinate-ui`.
*/

const styles = stylex.create({
  mark: { flexShrink: 0, width: "auto" },
  /*
    A lift in brightness, as security.determinate.systems' logo has, kept
    within the mark's own pixels: when it's hovered, or the link around it
    is (one that carries `stylex.defaultMarker()`, as `Navbar.Brand` does).
  */
  hover: {
    filter: {
      default: null,
      ":hover": "brightness(1.15)",
      [stylex.when.ancestor(":hover")]: "brightness(1.15)",
    },
    transitionProperty: "filter",
    transitionTimingFunction: motion.easing,
    transitionDuration: motion.duration,
  },
  sm: { height: sizes.iconSm },
  md: { height: sizes.iconLg },
  lg: { height: sizes.cardIcon },
});

export interface BrandmarkProps {
  /**
   * Its accessible name, "Determinate Systems", where it stands alone. Leave
   * it out beside the name, as in a navbar's brand: then it's decoration.
   */
  label?: string;

  /** Its height: `sm` beside small text, `md` in a navbar, `lg` on its own. */
  size?: "sm" | "md" | "lg";

  /**
   * Brightens on hover, for a mark that's a link, like a navbar's home
   * link. In `Navbar.Brand`, hovering the name brightens it too.
   */
  hover?: boolean;
}

/** Determinate's brandmark. */
const Brandmark: FC<BrandmarkProps> = ({
  label,
  size = "md",
  hover = false,
}) => {
  // Each mark's own gradient ids, so two on a page don't share them.
  // useId's colons aren't safe inside url(#…).
  const id = `brandmark-${useId().replace(/[^\w-]/g, "")}`;

  return (
    <svg
      viewBox="0 0.5 78.56 69"
      fill="none"
      {...(label === undefined
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": label })}
      {...stylex.props(styles.mark, styles[size], hover && styles.hover)}
    >
      <defs>
        <linearGradient
          id={`${id}-orange`}
          x1="74.408"
          x2="42.993"
          y1="7.791"
          y2="38.767"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset=".114" stopColor="#FAA61A" />
          <stop offset=".216" stopColor="#F78C28" />
          <stop offset=".404" stopColor="#F3623D" />
          <stop offset=".573" stopColor="#F0434D" />
          <stop offset=".717" stopColor="#EF3157" />
          <stop offset=".818" stopColor="#EE2A5A" />
        </linearGradient>
        <linearGradient
          id={`${id}-blue`}
          x1="36.749"
          x2="2.134"
          y1="31.94"
          y2="60.579"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset=".078" stopColor="#0D4BA0" />
          <stop offset=".249" stopColor="#0A60B1" stopOpacity=".785" />
          <stop offset=".6" stopColor="#0296DB" stopOpacity=".343" />
          <stop offset=".675" stopColor="#00A2E5" stopOpacity=".248" />
          <stop offset=".903" stopColor="#00AEEF" stopOpacity=".1" />
        </linearGradient>
        <linearGradient
          id={`${id}-magenta`}
          x1="54.77"
          x2="23.354"
          y1="19.29"
          y2="50.266"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset=".119" stopColor="#D01B8E" stopOpacity=".9" />
          <stop offset=".221" stopColor="#B82492" stopOpacity=".886" />
          <stop offset=".436" stopColor="#7B3B9E" stopOpacity=".855" />
          <stop offset=".745" stopColor="#1A5FB0" stopOpacity=".811" />
          <stop offset=".826" stopColor="#0069B5" stopOpacity=".8" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id}-orange)`}
        d="M78.556 35.004V11.999L58.917.5 39.278 11.999v23.005l19.64 11.498 19.638-11.498Z"
      />
      <path
        fill={`url(#${id}-blue)`}
        d="M39.278 58.001V34.996L19.64 23.497 0 34.998V58l19.639 11.5 19.64-11.499Z"
      />
      <path
        fill={`url(#${id}-magenta)`}
        d="M58.917 46.502V23.497L39.278 12 19.64 23.497v23.005l19.64 11.5 19.638-11.5Z"
      />
    </svg>
  );
};

export default Brandmark;
