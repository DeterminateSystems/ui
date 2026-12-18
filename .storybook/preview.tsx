import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks";
import type { Preview, StoryContext } from "@storybook/react-vite";
import * as stylex from "@stylexjs/stylex";

import "../src/styles/reset.css";
import "../src/styles/color-scheme.css";
import type React from "react";
import { MINIMAL_VIEWPORTS } from "storybook/viewport";

import type { ColorScheme } from "../src/color-scheme";
import { applyTheme, themeForScheme } from "../src/theme";
import { COLOR_SCHEME_GLOBAL, startingColorScheme } from "./colorScheme";
import { DocsPage } from "./DocsPage";
import { allModes } from "./modes";
import { themes } from "./themes";
import { useToolbarScheme } from "./useToolbarScheme";

const styles = stylex.create({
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
  // In the middle of the canvas, clear of what appears at its edges.
  centered: {
    alignItems: "center",
    alignContent: "center",
  },
  // Edge to edge, like a navbar.
  bleed: {
    display: "block",
    padding: 0,
  },
});

const viewports = structuredClone(MINIMAL_VIEWPORTS);
// Under 360px wide is rare: 400 pageviews in the 180 days before 2025-08-14.
viewports.mobile1.styles.width = "360px";
// Wider than the narrow page width, 80rem, so it shows narrower than a navbar.
viewports.wideDesktop = {
  name: "Wide desktop",
  styles: { width: "1440px", height: "900px" },
  type: "desktop",
};

function ThemedDocs(props: React.PropsWithChildren<DocsContainerProps>) {
  const scheme = useToolbarScheme();
  return <DocsContainer {...props} theme={themes[scheme]} />;
}

const preview: Preview = {
  decorators: [withColorScheme],

  // Flipped by manager.tsx, and set per snapshot by Chromatic's modes.
  initialGlobals: {
    [COLOR_SCHEME_GLOBAL]: startingColorScheme(),
  },

  parameters: {
    // The wrapper pads the story; `bleed: true` runs it edge to edge, and
    // `centered: true` centers it down the canvas too.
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

    docs: {
      container: ThemedDocs,
      page: DocsPage,
    },

    a11y: {
      // `npm test` fails on any axe violation.
      test: "error",
      // Base UI's focus guards are aria-hidden but focusable by design.
      context: {
        exclude: ["[data-base-ui-focus-guard]"],
      },
    },
  },

  tags: ["autodocs"],
};

/**
 * The story, centered and padded, filling the canvas in story view. In the
 * toolbar's scheme, unless the story leaves it to `data-theme`.
 */
const Wrapper: React.FC<
  React.PropsWithChildren<{
    scheme?: ColorScheme;
    fill: boolean;
    bleed: boolean;
    centered: boolean;
  }>
> = ({ children, scheme, fill, bleed, centered }) => {
  const { className = "", ...props } = stylex.props(
    styles.wrapper,
    fill && styles.fill,
    centered && styles.centered,
    bleed && styles.bleed,
  );
  return (
    <div {...props} className={scheme ? `${className} ${themeForScheme(scheme)}` : className}>
      {children}
    </div>
  );
};

function withColorScheme(Story: React.FC, context: StoryContext) {
  const { manageColorScheme = true } = context.parameters;

  if (!manageColorScheme) {
    // Leave the scheme to `data-theme`, as on a site.
    const root = document.documentElement;
    root.classList.remove(...`${themeForScheme("light")} ${themeForScheme("dark")}`.split(" "));
    root.style.removeProperty("color-scheme");
    root.style.setProperty(
      "--sb-page",
      `light-dark(${themes.light.appContentBg}, ${themes.dark.appContentBg})`,
    );
    return (
      <Wrapper
        fill={context.viewMode === "story"}
        bleed={context.parameters.bleed === true}
        centered={context.parameters.centered === true}
      >
        <Story />
      </Wrapper>
    );
  }

  const scheme: ColorScheme = context.globals[COLOR_SCHEME_GLOBAL] === "dark" ? "dark" : "light";

  // The page behind the story too, so nothing flashes between stories.
  applyTheme(document.documentElement, scheme);
  // Drop preview-head.html's guess, which would outrank the class.
  document.documentElement.style.removeProperty("color-scheme");
  document.documentElement.style.setProperty("--sb-page", themes[scheme].appContentBg);

  return (
    <Wrapper
      scheme={scheme}
      fill={context.viewMode === "story"}
      bleed={context.parameters.bleed === true}
      centered={context.parameters.centered === true}
    >
      <Story />
    </Wrapper>
  );
}

export default preview;
