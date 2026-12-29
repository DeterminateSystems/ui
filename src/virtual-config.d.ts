/** The site's `determinate-ui.config.ts`, as the Vite plugin serves it. */
declare module "virtual:determinate-ui/config" {
  // A relative import can't be named any other way inside `declare module`.
  // oxlint-disable-next-line typescript/consistent-type-imports
  const config: import("./config").UIConfig;
  export default config;
}
