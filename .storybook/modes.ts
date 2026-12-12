export const allModes = {
  light: {
    simulatedSystemColorScheme: "light",
  },

  dark: {
    simulatedSystemColorScheme: "dark",
  },

  mobile_small: {
    simulatedSystemColorScheme: "light",
    viewport: "mobile1",
  },

  mobile_large: {
    simulatedSystemColorScheme: "light",
    viewport: "mobile2",
  },

  tablet: {
    simulatedSystemColorScheme: "light",
    viewport: "tablet",
  },

  desktop: {
    simulatedSystemColorScheme: "light",
    viewport: "desktop",
  },
} as const;

/**
 * For a story of the phone's layout, like a navbar's on a phone: the tablet
 * and desktop modes would widen it past the layout it shows, and fail its
 * test. A story's modes are merged into `allModes`, not swapped for them,
 * so they're turned off here. The light and dark modes set no width, so
 * they keep the story's own phone viewport: it's still snapshotted in both
 * schemes.
 */
export const phoneModes = {
  tablet: { disable: true },
  desktop: { disable: true },
} as const;
