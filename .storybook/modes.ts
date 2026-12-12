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
 * A story of the phone's layout, like the Navbar's Phone: at a phone's
 * width only, in both schemes. Under `allModes`, the tablet and desktop
 * modes widen it past the layout it shows, and its test fails.
 */
export const phoneModes = {
  "phone light": {
    simulatedSystemColorScheme: "light",
    viewport: "mobile1",
  },

  "phone dark": {
    simulatedSystemColorScheme: "dark",
    viewport: "mobile1",
  },
} as const;
