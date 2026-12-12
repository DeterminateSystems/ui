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
import { themes } from "./themes";

// Storybook's own look, before the toolbar's first render: the scheme it
// will be in, so a dark Storybook doesn't open on a white sidebar.
addons.setConfig({ theme: themes[startingColorScheme()] });

/*
  One button in the toolbar that flips everything between light and dark:
  the stories, the Docs pages, and Storybook's own sidebar, toolbar and
  panels. It starts on the last choice, else the browser's own setting
  (`initialGlobals` in preview.tsx), and each click switches to the other.
*/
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

  // Storybook's own look follows: on a click, and on a link that opens
  // with the scheme in its URL. The choice is kept for the next load, and
  // the page behind the frame follows, so nothing shows white between.
  useEffect(() => {
    api.setOptions({ theme: themes[scheme] });
    rememberColorScheme(scheme);
    document.documentElement.dataset.scheme = scheme;
    document.documentElement.style.colorScheme = scheme;
    document.documentElement.style.backgroundColor = themes[scheme].appBg;
  }, [api, scheme]);

  return (
    // Storybook 11's toolbar button: an icon, named for a screen reader and
    // in its tooltip by `ariaLabel`.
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

addons.register("determinate/color-scheme", () => {
  addons.add("determinate/color-scheme/tool", {
    type: types.TOOL,
    title: "Color scheme",
    render: ColorSchemeToggle,
  });
});
