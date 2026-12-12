import { Button } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import { useSyncExternalStore, type FC } from "react";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";

import {
  readColorSchemePreference,
  setColorSchemePreference,
  subscribeColorScheme,
  type ColorSchemePreference,
} from "../color-scheme";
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
 * a sun, a moon, or a screen. It needs no provider: it keeps the choice in
 * localStorage and on `<html>`, where the head script
 * (`@determinate-systems/ui/color-scheme`) reads it, and every toggle on
 * the page stays in step.
 */
const ColorSchemeToggle: FC = () => {
  const preference = useSyncExternalStore(
    subscribeColorScheme,
    readColorSchemePreference,
    // A server has no stored choice; React moves to the reader's own as it
    // hydrates, without a mismatch.
    () => "auto" as const,
  );
  const next = CYCLE[(CYCLE.indexOf(preference) + 1) % CYCLE.length]!;
  const Icon = ICONS[preference];

  return (
    <Button
      onClick={() => setColorSchemePreference(next)}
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
