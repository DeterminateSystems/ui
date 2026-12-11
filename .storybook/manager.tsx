import { MoonIcon, SunIcon } from "@storybook/icons";
import React from "react";
import { IconButton } from "storybook/internal/components";
import { addons, types, useGlobals } from "storybook/manager-api";

import { COLOR_SCHEME_GLOBAL, systemColorScheme } from "./colorScheme";

/*
  One button in the toolbar that flips every story between light and dark.
  It starts on the browser's own setting (`initialGlobals` in preview.tsx),
  and each click switches to the other.
*/
function ColorSchemeToggle() {
  const [globals, updateGlobals] = useGlobals();
  const scheme = globals[COLOR_SCHEME_GLOBAL] ?? systemColorScheme();
  const next = scheme === "dark" ? "light" : "dark";

  return (
    <IconButton
      key="color-scheme"
      title={`Switch to ${next} mode`}
      onClick={() => updateGlobals({ [COLOR_SCHEME_GLOBAL]: next })}
    >
      {scheme === "dark" ? <MoonIcon /> : <SunIcon />}
    </IconButton>
  );
}

addons.register("determinate/color-scheme", () => {
  addons.add("determinate/color-scheme/tool", {
    type: types.TOOL,
    title: "Color scheme",
    render: ColorSchemeToggle,
  });
});
