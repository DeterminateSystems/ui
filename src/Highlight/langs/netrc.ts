import type { LanguageRegistration } from "@shikijs/core";

/*
  netrc, the credentials file Nix reads for a binary cache: our own grammar,
  as no editor ships one. A file is a run of keyword-value pairs, in any
  layout (`machine cache.example.com login nix password secret`): the
  keywords are coloured as keywords, the host as a name, and what's
  sign-in as strings. `macdef` (an FTP macro) is marked, not parsed.
*/
const netrc = {
  name: "netrc",
  displayName: "netrc",
  scopeName: "source.netrc",
  fileTypes: ["netrc", ".netrc"],
  patterns: [
    {
      name: "comment.line.number-sign.netrc",
      match: "(#).*$",
      captures: {
        1: { name: "punctuation.definition.comment.netrc" },
      },
    },
    {
      // The host a set of credentials is for.
      match: "\\b(machine)\\s+(\\S+)",
      captures: {
        1: { name: "keyword.other.netrc" },
        2: { name: "entity.name.function.host.netrc" },
      },
    },
    {
      match: "\\b(login|password|account)\\s+(\\S+)",
      captures: {
        1: { name: "keyword.other.netrc" },
        2: { name: "string.unquoted.netrc" },
      },
    },
    {
      // Credentials for any machine not named.
      name: "keyword.other.netrc",
      match: "\\b(default|macdef)\\b",
    },
  ],
} as unknown as LanguageRegistration;

export default [netrc];
