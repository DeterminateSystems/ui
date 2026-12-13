/** The site's `determinate-ui.config.ts`, as the Vite plugin serves it. */
declare module "virtual:determinate-ui/config" {
  const config: import("./config").UIConfig;
  export default config;
}
