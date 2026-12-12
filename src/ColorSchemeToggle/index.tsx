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

const CYCLE: readonly ColorSchemePreference[] = ["auto", "dark", "light"];

const ICONS = { light: LuSun, dark: LuMoon, auto: LuMonitor } as const;

const NAMES: Record<ColorSchemePreference, string> = {
  light: "light",
  dark: "dark",
  auto: "system",
};

/** Cycles system, dark, and light. Needs no provider. */
const ColorSchemeToggle: FC = () => {
  const preference = useSyncExternalStore(
    subscribeColorScheme,
    readColorSchemePreference,
    // The server's snapshot, so hydration doesn't mismatch.
    () => "auto" as const,
  );
  const next = CYCLE[(CYCLE.indexOf(preference) + 1) % CYCLE.length]!;
  const Icon = ICONS[preference];

  return (
    <Button
      onClick={() => setColorSchemePreference(next)}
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
