import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaApple, FaLinux, FaWindows } from "react-icons/fa6";
import { HiArrowUpRight } from "react-icons/hi2";
import { SiNixos } from "react-icons/si";

import useTabs from "../hooks/useTabs";
import { focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  media,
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

/*
  Built from security.determinate.systems' parts: its card (a large radius,
  a border, no shadow), its navbar's items for the tabs (quiet text, a pale
  fill under the current one), and its one filled, rounded button for the
  download. The tabs sit in a footer under the panel, as on the docs site.
*/
const styles = stylex.create({
  card: {
    maxWidth: sizes.cardMax,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    backgroundColor: colors.card,
    color: colors.foreground,
  },

  // Below the panel, across the card's full width, set off by a rule.
  footer: {
    paddingBlock: space.sm,
    paddingInline: {
      default: space.md,
      [media.sm]: space.lg,
    },
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },

  // Wraps on a phone rather than scrolling: the labels are short.
  row: {
    display: "flex",
    flexWrap: "wrap",
    gap: space.xxs,
  },
  tab: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    height: sizes.control,
    paddingInline: {
      default: space.xs,
      [media.sm]: space.sm,
    },
    borderRadius: radii.sm,
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    whiteSpace: "nowrap",
    textDecoration: "none",
    cursor: "pointer",
  },
  tabSelected: {
    backgroundColor: colors.accent,
    color: colors.foreground,
    cursor: "default",
  },
  // Only from `sm` up: on a phone the four labels fit one row without them.
  tabIcon: {
    display: {
      default: "none",
      [media.sm]: "block",
    },
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
  // The NixOS tab's arrow: it leaves the card.
  tabArrow: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },

  // The panel itself carries no `display`, which would override `hidden`.
  body: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: space.lg,
    padding: {
      default: space.lg,
      [media.sm]: space.xl,
    },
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

  download: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    paddingBlock: space.sm,
    paddingInline: space.lg,
    borderRadius: radii.full,
    backgroundColor: {
      default: colors.primary,
      ":hover": colors.primaryHover,
    },
    color: colors.primaryForeground,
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
 * A call to action for installing Determinate Nix: a card with a tab for
 * each system along its foot. macOS gets the package download; WSL and Linux get the
 * installer command; NixOS leads to its own guide.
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
  const { tabListProps, tabProps, panelProps } = useTabs(
    targets,
    active,
    choose,
  );

  const tabStyles = (selected = false) =>
    stylex.props(
      transition.colors,
      focusRing.offset,
      styles.tab,
      selected && styles.tabSelected,
    );

  return (
    <div {...stylex.props(styles.card)}>
      {targets.map((target) => (
        <div key={target} {...panelProps(target)}>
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
        </div>
      ))}

      <div {...stylex.props(styles.footer, styles.row)}>
        {/*
          A tab that switches the panel is a button in the tablist; NixOS,
          which leads to its own guide, is a link, so it sits outside it.
        */}
        <div
          {...tabListProps("Operating system")}
          {...stylex.props(styles.row)}
        >
          {targets.map((target) => {
            const { label, icon: Icon } = panels[target];
            return (
              <button
                key={target}
                {...tabProps(target)}
                {...tabStyles(target === active)}
              >
                <Icon aria-hidden="true" {...stylex.props(styles.tabIcon)} />
                {label}
              </button>
            );
          })}
        </div>
        <a href={nixosHref} {...tabStyles()}>
          <SiNixos aria-hidden="true" {...stylex.props(styles.tabIcon)} />
          NixOS
          <HiArrowUpRight
            aria-hidden="true"
            {...stylex.props(styles.tabArrow)}
          />
        </a>
      </div>
    </div>
  );
};

export default InstallCTA;
