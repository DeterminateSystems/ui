import * as stylex from "@stylexjs/stylex";
import React, { useState } from "react";

import type { Preview, StoryContext } from "@storybook/react-vite";

import "../src/styles/reset.css";
import ColorProvider from "../src/ColorProvider";
import { applyTheme } from "../src/theme";
import type { ColorScheme } from "../src/ColorContext";
import { MINIMAL_VIEWPORTS } from "storybook/viewport";
import {
  DocsContainer,
  type DocsContainerProps,
} from "@storybook/addon-docs/blocks";

import { COLOR_SCHEME_GLOBAL, startingColorScheme } from "./colorScheme";
import { themes } from "./themes";
import { useToolbarScheme } from "./useToolbarScheme";
import { allModes } from "./modes";

const styles = stylex.create({
  // The `ColorProvider` root, so it takes the scheme's page colours.
  wrapper: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "flex-start",
    alignContent: "flex-start",
    padding: {
      default: "1rem",
      "@media (min-width: 48rem)": "2rem",
    },
  },
  fill: {
    minHeight: "100vh",
  },
  // Edge to edge, for a page's own frame, like a navbar.
  bleed: {
    display: "block",
    padding: 0,
  },
});

const viewports = structuredClone(MINIMAL_VIEWPORTS);
// The original mobile1 width is 320px.
// We've only seen 400 pageviews from something smaller than 360px.
// Measured of the 180 days prior to 2025-08-14.
viewports.mobile1.styles.width = "360px";

/** A Docs page in Storybook's theme for the toolbar's scheme. */
function ThemedDocs(props: React.PropsWithChildren<DocsContainerProps>) {
  const scheme = useToolbarScheme();
  return <DocsContainer {...props} theme={themes[scheme]} />;
}

const preview: Preview = {
  decorators: [withColorScheme],

  // The toolbar's sun and moon (manager.tsx) flip this; it opens on the
  // browser's own setting. Chromatic's modes set it per snapshot.
  initialGlobals: {
    [COLOR_SCHEME_GLOBAL]: startingColorScheme(),
  },

  parameters: {
    // The wrapper pads the story itself, and fills the canvas behind it.
    // A story with `bleed: true` runs edge to edge, like a navbar.
    layout: "fullscreen",

    chromatic: {
      modes: allModes,
    },

    viewport: {
      options: viewports,
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    // Docs pages in the toolbar's scheme, as Storybook's own look is.
    docs: {
      container: ThemedDocs,
    },

    a11y: {
      // Every story is checked with axe in `npm test`, and a violation fails
      // it (and CI). A story can opt out with `a11y: { test: "todo" }`.
      test: "error",
      // Base UI's focus guards: aria-hidden spans either side of an open
      // popup that catch Tab and hand focus on, so it moves into and out of
      // the popup in order. axe calls a focusable aria-hidden element a
      // violation, but a screen reader never stops on one.
      context: {
        exclude: ["[data-base-ui-focus-guard]"],
      },
    },
  },

  tags: ["autodocs"],
};

/**
 * Renders the story inside a `ColorProvider` for the toolbar's scheme, rooted
 * on a wrapper so the scheme stays the story's own. In the story view the
 * wrapper fills the canvas, so dark mode reaches its edges; on a Docs page
 * it's only as tall as the story.
 */
const Wrapper: React.FC<
  React.PropsWithChildren<{
    scheme: ColorScheme;
    fill: boolean;
    bleed: boolean;
  }>
> = ({ children, scheme, fill, bleed }) => {
  // State rather than a ref, so the provider renders once the element exists.
  const [root, setRoot] = useState<HTMLElement | null>(null);

  return (
    <div
      ref={setRoot}
      {...stylex.props(
        styles.wrapper,
        fill && styles.fill,
        bleed && styles.bleed,
      )}
    >
      {root !== null && (
        <ColorProvider
          simulatedSystemColorScheme={scheme}
          preferredColorScheme="auto"
          useLocalStorage={false}
          root={root}
        >
          {children}
        </ColorProvider>
      )}
    </div>
  );
};

function withColorScheme(Story: React.FC, context: StoryContext) {
  const { manageColorProvider = true } = context.parameters;

  if (!manageColorProvider) {
    return <Story />;
  }

  const scheme: ColorScheme =
    context.globals[COLOR_SCHEME_GLOBAL] === "dark" ? "dark" : "light";

  // The page behind the story, too, in the story view: between stories
  // Storybook unmounts the old one and shows the bare page for a moment,
  // which would otherwise be the browser's own (white, in a light system)
  // under a dark story. A Docs page follows too, as its own look does
  // (`ThemedDocs`), so its native controls are dark on dark.
  applyTheme(document.documentElement, scheme);
  // preview-head.html's first guess, which would outrank the class; and
  // the page's background, kept in step with it, so between stories (when
  // Storybook shows the bare page) there's no flash of the other scheme.
  document.documentElement.style.removeProperty("color-scheme");
  document.documentElement.style.setProperty(
    "--sb-page",
    themes[scheme].appContentBg,
  );

  return (
    <Wrapper
      scheme={scheme}
      fill={context.viewMode === "story"}
      bleed={context.parameters.bleed === true}
    >
      <Story />
    </Wrapper>
  );
}

export default preview;
