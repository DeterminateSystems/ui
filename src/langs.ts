/*
  Grammars Shiki doesn't ship, for a site's config, on their own entry so a
  site loads only those it lists:

    import { rego } from "@determinate-systems/ui/langs";
    export default defineConfig({ languages: [rego] });
*/
export { default as netrc } from "./Highlight/langs/netrc";
export { default as rego } from "./Highlight/langs/rego";
