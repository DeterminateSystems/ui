/** The site's `determinate-ui.config.ts`, or with no plugin, the empty config. */
declare module "@determinate-systems/ui/site-config" {
  const config: import("./config").UIConfig;
  export default config;
}
