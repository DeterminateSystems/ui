"use client";

import * as stylex from "@stylexjs/stylex";
import { type FC, type ReactNode, useEffect, useState } from "react";
import type { IconType } from "react-icons";
import { FaApple, FaLinux, FaWindows } from "react-icons/fa6";
import { HiArrowDownTray } from "react-icons/hi2";
import { SiNixos } from "react-icons/si";

import Button from "../Button";
import Card from "../Card";
import CodeBlock from "../CodeBlock";
import Stack from "../Stack";
import Tabs from "../Tabs";
import { media, sizes } from "../theme/tokens.stylex";
import pkgIcon from "./pkgIcon";
import { INSTALL_TARGET_SLUGS } from "./script";
import {
  INSTALL_COMMAND,
  InstallTarget,
  MACOS_PACKAGE_URL,
  NIXOS_GUIDE_PATH,
  parseInstallTarget,
} from "./types";
import useInstallTarget, {
  readStored,
  rememberedTarget,
} from "./useInstallTarget";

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
  each panel's contents: a title and lead, then the macOS download (a large
  outline `Button`) or the installer command.
*/
const styles = stylex.create({
  root: {
    maxWidth: sizes.cardMax,
  },
  command: {
    alignSelf: "stretch",
  },
  // Across the panel on a phone, so the label can wrap rather than overflow.
  download: {
    alignSelf: {
      default: "stretch",
      [media.sm]: "start",
    },
  },
  // The package itself, before the label: what the reader is about to get.
  downloadArrow: {
    width: sizes.iconMd,
    height: sizes.iconMd,
  },
  // No margin, whatever a site's prose or reset gives an <img>.
  downloadIcon: {
    margin: 0,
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

  /**
   * Where the NixOS tab leads: a path on the same site, or a full URL such as
   * `https://docs.determinate.systems/guides/nixos-installation`. Defaults to
   * `/guides/nixos-installation`.
   */
  nixosHref?: string;

  /**
   * What the WSL and Linux tabs show, in place of the built-in command
   * block: for a site that renders its code blocks its own way. It should
   * show {@link INSTALL_COMMAND}.
   */
  command?: ReactNode;
}

type InstallCardProps = Omit<InstallCTAProps, "initialTarget"> & {
  initialTarget: PanelTarget;
};

/** The card itself, open on `initialTarget`. */
const InstallCard: FC<InstallCardProps> = ({
  initialTarget,
  storageKey,
  nixosHref = NIXOS_GUIDE_PATH,
  command,
}) => {
  const [active, choose] = useInstallTarget(targets, {
    initial: initialTarget,
    storageKey,
  });

  return (
    <Tabs
      variant="outline"
      value={active}
      onValueChange={(value) => {
        const target = parseInstallTarget(value);
        if (isPanelTarget(target)) choose(target);
      }}
    >
      {targets.map((target) => (
        <Tabs.Panel key={target} value={target}>
          <Stack gap="lg" align="start">
            <Card.Header>
              <Card.Title as="p">Get Determinate for {target}</Card.Title>
              <Card.Description>{panels[target].lead}</Card.Description>
            </Card.Header>

            {target === InstallTarget.MacOS ? (
              <div {...stylex.props(styles.download)}>
                <Button
                  href={MACOS_PACKAGE_URL}
                  download
                  size="lg"
                  fullWidth
                  icon={
                    <img
                      src={pkgIcon}
                      alt=""
                      {...stylex.props(styles.downloadIcon)}
                    />
                  }
                  endIcon={
                    <HiArrowDownTray {...stylex.props(styles.downloadArrow)} />
                  }
                >
                  Download Determinate Nix
                </Button>
              </div>
            ) : (
              <div {...stylex.props(styles.command)}>
                {command ?? (
                  <CodeBlock
                    code={INSTALL_COMMAND}
                    lang="shellscript"
                    label="Install command"
                  />
                )}
              </div>
            )}
          </Stack>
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
  );
};

/*
  Until it has mounted, InstallCTA renders a card for each system and shows
  the one for `data-install-target`, which installTargetScript sets before
  the first paint. Without the attribute, it shows macOS. Plain CSS, as
  StyleX can't select `:root[…]`; React hoists it into <head> once.
*/
const targetRule = `
:root:not([data-install-target="wsl"], [data-install-target="linux"])
  [data-install-cta-target]:not([data-install-cta-target="macos"]),
:root[data-install-target="wsl"]
  [data-install-cta-target]:not([data-install-cta-target="wsl"]),
:root[data-install-target="linux"]
  [data-install-cta-target]:not([data-install-cta-target="linux"]) {
  display: none;
}`;

/** The target the head script put on `<html>`, if it's one with a panel. */
function headTarget(): PanelTarget | undefined {
  const slug = document.documentElement.getAttribute("data-install-target");
  return targets.find((target) => INSTALL_TARGET_SLUGS[target] === slug);
}

/**
 * A call to action for installing Determinate Nix: a `Tabs` card with a
 * panel for each system and the tabs along its foot. macOS gets the package
 * download; WSL and Linux get the installer command; NixOS leads to its own
 * guide.
 *
 * Without `initialTarget`, the server renders a card for each system and
 * its own stylesheet shows the one `installTargetScript` picked, so the
 * right one shows from the first paint. Once mounted, the others go. Without
 * the script, macOS shows until the card has mounted and guessed.
 */
const InstallCTA: FC<InstallCTAProps> = ({ initialTarget, ...props }) => {
  const [shown, setShown] = useState<PanelTarget | undefined>(() =>
    isPanelTarget(initialTarget) ? initialTarget : undefined,
  );

  useEffect(() => {
    if (shown !== undefined) return;
    setShown(
      readStored(props.storageKey, targets) ??
        headTarget() ??
        rememberedTarget(targets, props.storageKey),
    );
    // Decided once, on mount.
  }, []);

  return (
    <div {...stylex.props(styles.root)}>
      <style href="install-cta-target" precedence="default">
        {targetRule}
      </style>
      {targets
        .filter((target) => shown === undefined || target === shown)
        .map((target) => (
          // Keyed by target, so the card that stays isn't mounted again.
          <div
            key={target}
            data-install-cta-target={
              shown === undefined ? INSTALL_TARGET_SLUGS[target] : undefined
            }
          >
            <InstallCard initialTarget={target} {...props} />
          </div>
        ))}
    </div>
  );
};

export default InstallCTA;
