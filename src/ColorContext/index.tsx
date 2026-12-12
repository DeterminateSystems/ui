import React from "react";

export type ColorSchemePreference = "auto" | ColorScheme;
export type ColorScheme = "light" | "dark";

export interface ColorContextValue {
  readonly preference: ColorSchemePreference;
  readonly scheme: ColorScheme;
  readonly setPreference: (preference: ColorSchemePreference) => void;
  readonly setScheme: (scheme: ColorScheme) => void;
  /**
   * The element the scheme is set on. A popup opens inside it, so it takes
   * the same scheme as the page it opens over.
   */
  readonly root: Element;
}

const ColorContext = React.createContext<ColorContextValue>(null!);

export default ColorContext;
