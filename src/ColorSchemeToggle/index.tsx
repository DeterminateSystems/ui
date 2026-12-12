import { Button } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import { useContext, type FC } from "react";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";

import ColorContext, { type ColorSchemePreference } from "../ColorContext";
import { control, focusRing, transition } from "../theme/styles";
import { colors, radii, sizes } from "../theme/tokens.stylex";

const styles = stylex.create({
  toggle: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: sizes.control,
    height: sizes.control,
    borderRadius: radii.md,
    cursor: "pointer",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
  },
  icon: {
    width: sizes.iconMd,
    height: sizes.iconMd,
  },
});

/** The order a press goes through, as on security.determinate.systems. */
const CYCLE: readonly ColorSchemePreference[] = ["light", "dark", "auto"];

const ICONS = { light: LuSun, dark: LuMoon, auto: LuMonitor } as const;

const NAMES: Record<ColorSchemePreference, string> = {
  light: "light",
  dark: "dark",
  auto: "system",
};

/**
 * The color scheme: light, dark, or the system's, each press the next, as
 * security.determinate.systems' toggle goes. Its icon is the scheme chosen:
 * a sun, a moon, or a screen. It sets the preference in the nearest
 * `ColorProvider`, which remembers it; outside one, it renders nothing.
 */
const ColorSchemeToggle: FC = () => {
  const color = useContext(ColorContext);
  if (color === null) return null;

  const { preference } = color;
  const next = CYCLE[(CYCLE.indexOf(preference) + 1) % CYCLE.length]!;
  const Icon = ICONS[preference];

  return (
    <Button
      onClick={() => color.setPreference(next)}
      // What it is, and what a press does: "Color scheme: light. Switch to
      // dark."
      aria-label={`Color scheme: ${NAMES[preference]}. Switch to ${NAMES[next]}.`}
      title={`Color scheme: ${NAMES[preference]}`}
      {...stylex.props(
        control.reset,
        transition.colors,
        focusRing.offset,
        styles.toggle,
      )}
    >
      <Icon aria-hidden="true" {...stylex.props(styles.icon)} />
    </Button>
  );
};

export default ColorSchemeToggle;
