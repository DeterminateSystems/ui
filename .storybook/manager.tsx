import { MoonIcon, SunIcon } from "@storybook/icons";
import React, { useEffect } from "react";
import { Button } from "storybook/internal/components";
import {
  addons,
  types,
  useGlobals,
  useStorybookApi,
} from "storybook/manager-api";

import {
  COLOR_SCHEME_GLOBAL,
  rememberColorScheme,
  startingColorScheme,
} from "./colorScheme";
import { heading } from "./heading";
import { themes } from "./themes";

// Open in the right scheme, not on a white sidebar.
addons.setConfig({ theme: themes[startingColorScheme()] });

/** Flips the stories, Docs pages, and Storybook itself between light and dark. */
function ColorSchemeToggle() {
  const [globals, updateGlobals] = useGlobals();
  const api = useStorybookApi();
  const scheme: "light" | "dark" =
    globals[COLOR_SCHEME_GLOBAL] === "dark" ||
    (globals[COLOR_SCHEME_GLOBAL] === undefined &&
      startingColorScheme() === "dark")
      ? "dark"
      : "light";
  const next = scheme === "dark" ? "light" : "dark";

  // Persist, and paint behind the frame so nothing flashes white.
  useEffect(() => {
    api.setOptions({ theme: themes[scheme] });
    rememberColorScheme(scheme);
    document.documentElement.dataset.scheme = scheme;
    document.documentElement.style.colorScheme = scheme;
    document.documentElement.style.backgroundColor = themes[scheme].appBg;
  }, [api, scheme]);

  return (
    <Button
      key="color-scheme"
      variant="ghost"
      padding="small"
      ariaLabel={`Switch to ${next} mode`}
      onClick={() => updateGlobals({ [COLOR_SCHEME_GLOBAL]: next })}
    >
      {scheme === "dark" ? <MoonIcon /> : <SunIcon />}
    </Button>
  );
}

/** Titles the tab as the Docs page is headed, `Atom/Button`. */
new MutationObserver(() => {
  const docs = new URLSearchParams(location.search)
    .get("path")
    ?.startsWith("/docs/");
  const title = docs
    ? heading(document.title).replace(/ - (?:(?! - ).)*⋅ Storybook$/, "")
    : heading(document.title);
  if (title !== document.title) document.title = title;
}).observe(document.head, {
  childList: true,
  subtree: true,
  characterData: true,
});

addons.register("determinate/color-scheme", () => {
  addons.add("determinate/color-scheme/tool", {
    type: types.TOOL,
    title: "Color scheme",
    render: ColorSchemeToggle,
  });
});
