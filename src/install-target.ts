/*
  What a site needs to pick the install target before `InstallCTA` has
  hydrated: the targets, the user-agent guess, and a `<head>` script that
  decides as the card does.

  Its own entry point, `@determinate-systems/ui/install-target`, with no
  React and no CSS, so a server-rendered layout can import it:

    import { installTargetScript } from "@determinate-systems/ui/install-target";
*/
export {
  INSTALL_COMMAND,
  InstallTarget,
  detectInstallTarget,
  parseInstallTarget,
} from "./InstallCTA/types";

export {
  INSTALL_TARGET_SLUGS,
  type InstallTargetScriptOptions,
  type InstallTargetSlug,
  PANEL_TARGETS,
  installTargetScript,
} from "./InstallCTA/script";
