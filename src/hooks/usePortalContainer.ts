import { useContext, type ContextType } from "react";

import ColorContext from "../ColorContext";

/**
 * Where a popup opens: inside the `ColorProvider` root, so it has the
 * page's color scheme. Otherwise, at the end of `<body>`, it follows the
 * page around the root, which differs when the provider is rooted below
 * `<body>` or its scheme was picked with `ColorSchemeToggle`. Outside a
 * provider, `undefined`: `<body>`, as usual.
 */
export default function usePortalContainer(): HTMLElement | undefined {
  // `null!` is the context's default, so outside a provider it's null.
  const root = (useContext(ColorContext) as ColorContextValueOrNull)?.root;
  return root instanceof HTMLElement ? root : undefined;
}

type ColorContextValueOrNull = ContextType<typeof ColorContext> | null;
