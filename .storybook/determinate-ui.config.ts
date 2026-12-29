import docker from "@shikijs/langs/docker";
import ini from "@shikijs/langs/ini";
import markdown from "@shikijs/langs/markdown";
import powershell from "@shikijs/langs/powershell";
import python from "@shikijs/langs/python";
import rust from "@shikijs/langs/rust";
import sql from "@shikijs/langs/sql";
import terraform from "@shikijs/langs/terraform";
import typescript from "@shikijs/langs/typescript";

import { defineConfig } from "../src/config";
import { netrc, rego } from "../src/langs";

/*
  Storybook's config, as a site's `determinate-ui.config.ts` would be: the
  languages the Highlight samples show, past the built-in ones.
*/
export default defineConfig({
  languages: [
    docker,
    ini,
    markdown,
    netrc,
    powershell,
    python,
    rego,
    rust,
    sql,
    terraform,
    typescript,
  ],
});
