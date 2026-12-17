import config from "@determinate-systems/oxlint-config/typed";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [config],
  ignorePatterns: ["lib", "storybook-static"],
  rules: {
    // A stylesheet is imported for what it does, not for a binding.
    "import/no-unassigned-import": ["warn", { allow: ["**/*.css"] }],
  },
});
