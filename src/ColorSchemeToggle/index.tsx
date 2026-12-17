"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, type FC } from "react";
import { HiOutlineComputerDesktop, HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";

import Button from "../Button";
import type { ColorSchemePreference } from "../color-scheme";

const CYCLE: readonly ColorSchemePreference[] = ["system", "dark", "light"];

const ICONS = {
  light: HiOutlineSun,
  dark: HiOutlineMoon,
  system: HiOutlineComputerDesktop,
} as const;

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
  const next = CYCLE[(CYCLE.indexOf(preference) + 1) % CYCLE.length];

  // Keeps `data-theme-preference`, which picks the icon, in step with the
  // choice once it changes here.
  useEffect(() => {
    if (mounted) {
      document.documentElement.dataset.themePreference = preference;
    }
  }, [mounted, preference]);

  return (
    <Button
      variant="ghost"
      onClick={() => setTheme(next)}
      aria-label={`Color scheme: ${NAMES[preference]}. Switch to ${NAMES[next]}.`}
      title={`Color scheme: ${NAMES[preference]}`}
      icon={CYCLE.map((choice) => {
        const Icon = ICONS[choice];
        return <Icon key={choice} data-color-scheme-icon={choice} />;
      })}
    />
  );
};

export default ColorSchemeToggle;
