"use client";

import { Button } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import { useTheme } from "next-themes";
import { useEffect, useState, type FC } from "react";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";

import type { ColorSchemePreference } from "../color-scheme";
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

const CYCLE: readonly ColorSchemePreference[] = ["system", "dark", "light"];

const ICONS = { light: LuSun, dark: LuMoon, system: LuMonitor } as const;

const NAMES: Record<ColorSchemePreference, string> = {
  light: "light",
  dark: "dark",
  system: "system",
};

/**
 * Cycles system, dark, and light. Needs `ThemeProvider` around the app, and
 * `colorSchemeScript` and `global.min.css`'s rules, which show the icon for
 * the reader's choice before React runs.
 */
const ColorSchemeToggle: FC = () => {
  const { theme, setTheme } = useTheme();
  // The choice is only known in the browser: "system" until then, as on
  // the server, so hydration doesn't mismatch.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const preference: ColorSchemePreference =
    mounted && (theme === "light" || theme === "dark") ? theme : "system";
  const next = CYCLE[(CYCLE.indexOf(preference) + 1) % CYCLE.length]!;

  // Keeps `data-theme-preference`, which picks the icon, in step with the
  // choice once it changes here.
  useEffect(() => {
    if (mounted) document.documentElement.dataset.themePreference = preference;
  }, [mounted, preference]);

  return (
    <Button
      onClick={() => setTheme(next)}
      aria-label={`Color scheme: ${NAMES[preference]}. Switch to ${NAMES[next]}.`}
      title={`Color scheme: ${NAMES[preference]}`}
      {...stylex.props(
        control.reset,
        transition.colors,
        focusRing.offset,
        styles.toggle,
      )}
    >
      {CYCLE.map((choice) => {
        const Icon = ICONS[choice];
        return (
          <Icon
            key={choice}
            aria-hidden="true"
            data-color-scheme-icon={choice}
            {...stylex.props(styles.icon)}
          />
        );
      })}
    </Button>
  );
};

export default ColorSchemeToggle;
