/** What Chromatic captures of every story: each scheme, and a phone. */
export const allModes = {
  light: {
    simulatedSystemColorScheme: "light",
    viewport: "desktop",
  },

  dark: {
    simulatedSystemColorScheme: "dark",
    viewport: "desktop",
  },

  mobile_small: {
    simulatedSystemColorScheme: "light",
    viewport: "mobile1",
  },
} as const;

// A mode's viewport outranks the story's own, so a story with its own width
// sets it here too. Modes merge, so these keep each scheme.

/** For a phone-width story: both schemes on a phone. */
export const phoneModes = {
  light: { viewport: "mobile1" },
  dark: { viewport: "mobile1" },
  mobile_small: { disable: true },
} as const;

/** For a tablet-width story: both schemes on a tablet. */
export const tabletModes = {
  light: { viewport: "tablet" },
  dark: { viewport: "tablet" },
  mobile_small: { disable: true },
} as const;

/** For a desktop-width story: both schemes, and no phone. */
export const desktopModes = {
  mobile_small: { disable: true },
} as const;

/** For a story wider than a desktop: both schemes on a wide one. */
export const wideDesktopModes = {
  light: { viewport: "wideDesktop" },
  dark: { viewport: "wideDesktop" },
  mobile_small: { disable: true },
} as const;
