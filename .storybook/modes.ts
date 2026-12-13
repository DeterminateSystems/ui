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

/** For a phone-width story: modes merge, so the wide ones are turned off. */
export const phoneModes = {
  tablet: { disable: true },
  desktop: { disable: true },
} as const;

/** For a tablet-width story: the phone and desktop modes are turned off. */
export const tabletModes = {
  mobile_small: { disable: true },
  mobile_large: { disable: true },
  desktop: { disable: true },
} as const;

/** For a desktop-width story: the phone and tablet modes are turned off. */
export const desktopModes = {
  mobile_small: { disable: true },
  mobile_large: { disable: true },
  tablet: { disable: true },
} as const;
