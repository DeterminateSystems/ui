import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaApple, FaLinux, FaWindows } from "react-icons/fa6";
import { SiNixos } from "react-icons/si";

import Tabs from "../Tabs";
import { focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";
import InstallCommand from "./InstallCommand";
import pkgIcon from "./pkgIcon";
import {
  INSTALL_COMMAND,
  InstallTarget,
  MACOS_PACKAGE_URL,
  NIXOS_GUIDE_URL,
  parseInstallTarget,
} from "./types";
import useInstallTarget from "./useInstallTarget";

export { InstallTarget, INSTALL_COMMAND, detectInstallTarget } from "./types";

type Panel = {
  /** The tab's own short name; the panel's title gives the full one. */
  label: string;
  icon: IconType;
  lead: string;
};

/** The tabs that open a panel, in order. NixOS is a link, so it isn't one. */
const panels = {
  [InstallTarget.MacOS]: {
    label: "macOS",
    icon: FaApple,
    lead: "Use our package installer",
  },
  [InstallTarget.WSL]: {
    label: "WSL",
    icon: FaWindows,
    lead: "Use the Determinate Nix Installer CLI",
  },
  [InstallTarget.Linux]: {
    label: "Linux",
    icon: FaLinux,
    lead: "Use the Determinate Nix Installer CLI",
  },
} as const satisfies Record<string, Panel>;

type PanelTarget = keyof typeof panels;

const targets = Object.keys(panels) as PanelTarget[];

function isPanelTarget(value: InstallTarget | undefined): value is PanelTarget {
  return targets.some((target) => target === value);
}

/*
  The card, the tabs, and the rule between them are `Tabs`'. What's left is
  each panel's contents: a title and lead, then the macOS download (an
  outline pill) or the installer command.
*/
const styles = stylex.create({
  root: {
    maxWidth: sizes.cardMax,
  },
  body: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: space.lg,
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: space.xs,
  },
  title: {
    margin: 0,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.semibold,
    letterSpacing: "-0.01em",
    lineHeight: lineHeights.tight,
    color: colors.foreground,
  },
  lead: {
    margin: 0,
    fontSize: fontSizes.base,
    lineHeight: lineHeights.normal,
    color: colors.mutedForeground,
  },
  command: {
    alignSelf: "stretch",
  },
  // An outline button: clearly the thing to press, in the card's own
  // colours rather than a block of brand blue.
  download: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    paddingBlock: space.sm,
    paddingInlineStart: space.md,
    paddingInlineEnd: space.lg,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.full,
    backgroundColor: {
      default: colors.card,
      ":hover": colors.accent,
    },
    color: colors.foreground,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.semibold,
    textDecoration: "none",
  },
  // The package itself, before the label: what the reader is about to get.
  downloadIcon: {
    flexShrink: 0,
    width: sizes.iconLg,
    height: "auto",
  },
});

export interface InstallCTAProps {
  /**
   * The tab to open, in place of the one guessed from the browser's user
   * agent (or remembered, with `storageKey`). Choosing NixOS has no effect,
   * since its tab is a link.
   */
  initialTarget?: InstallTarget;

  /**
   * A `localStorage` key to remember the reader's choice under, so every
   * install card on a site, and later visits, open on it. Off by default.
   */
  storageKey?: string;

  /** Where the NixOS tab leads. Defaults to the docs site's NixOS guide. */
  nixosHref?: string;

  /**
   * What the WSL and Linux tabs show, in place of the built-in command
   * block: for a site that renders its code blocks its own way. It should
   * show {@link INSTALL_COMMAND}.
   */
  command?: ReactNode;
}

/**
 * A call to action for installing Determinate Nix: a `Tabs` card with a
 * panel for each system and the tabs along its foot. macOS gets the package
 * download; WSL and Linux get the installer command; NixOS leads to its own
 * guide.
 *
 * The first render is macOS, so the server and client agree; the guess from
 * the user agent follows once it's mounted.
 */
const InstallCTA: FC<InstallCTAProps> = ({
  initialTarget,
  storageKey,
  nixosHref = NIXOS_GUIDE_URL,
  command,
}) => {
  const [active, choose] = useInstallTarget(targets, {
    initial: initialTarget,
    storageKey,
  });

  return (
    <div {...stylex.props(styles.root)}>
      <Tabs
        value={active}
        onValueChange={(value) => {
          const target = parseInstallTarget(value);
          if (isPanelTarget(target)) choose(target);
        }}
      >
        {targets.map((target) => (
          <Tabs.Panel key={target} value={target}>
            <div {...stylex.props(styles.body)}>
              <div {...stylex.props(styles.header)}>
                <p {...stylex.props(styles.title)}>
                  Get Determinate for {target}
                </p>
                <p {...stylex.props(styles.lead)}>{panels[target].lead}</p>
              </div>

              {target === InstallTarget.MacOS ? (
                <a
                  href={MACOS_PACKAGE_URL}
                  download
                  {...stylex.props(
                    transition.colors,
                    focusRing.offset,
                    focusRing.wide,
                    styles.download,
                  )}
                >
                  <img
                    src={pkgIcon}
                    alt=""
                    {...stylex.props(styles.downloadIcon)}
                  />
                  Download Determinate Nix
                </a>
              ) : (
                <div {...stylex.props(styles.command)}>
                  {command ?? <InstallCommand command={INSTALL_COMMAND} />}
                </div>
              )}
            </div>
          </Tabs.Panel>
        ))}

        <Tabs.List
          label="Operating system"
          placement="bottom"
          trailing={
            <Tabs.Link href={nixosHref} icon={SiNixos}>
              NixOS
            </Tabs.Link>
          }
        >
          {targets.map((target) => (
            <Tabs.Tab key={target} value={target} icon={panels[target].icon}>
              {panels[target].label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs>
    </div>
  );
};

export default InstallCTA;
