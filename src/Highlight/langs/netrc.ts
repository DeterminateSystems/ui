import type { LanguageRegistration } from "@shikijs/core";

/*
  netrc, the credentials file Nix reads for a binary cache: our own grammar,
  as no editor ships one. A file is a run of keyword-value pairs, in any
  layout (`machine cache.example.com login nix password secret`): the
  keywords are colored as keywords, the host as a name, and what's
  sign-in as strings. `macdef` (an FTP macro) is marked, not parsed.
*/
const netrc: LanguageRegistration = {
  name: "netrc",
  displayName: "netrc",
  scopeName: "source.netrc",
  fileTypes: ["netrc", ".netrc"],
  repository: {},
  patterns: [
    {
      name: "comment.line.number-sign.netrc",
      match: "(#).*$",
      captures: {
        1: { name: "punctuation.definition.comment.netrc" },
      },
    },
    // A keyword's value may be on a later line, so each pair runs from the
    // keyword to the next token.
    {
      // The host a set of credentials is for.
      begin: "\\b(machine)\\b",
      beginCaptures: { 1: { name: "keyword.other.netrc" } },
      end: "\\S+",
      endCaptures: { 0: { name: "entity.name.function.host.netrc" } },
    },
    {
      begin: "\\b(login|password|account)\\b",
      beginCaptures: { 1: { name: "keyword.other.netrc" } },
      end: "\\S+",
      endCaptures: { 0: { name: "string.unquoted.netrc" } },
    },
    {
      // Credentials for any machine not named.
      name: "keyword.other.netrc",
      match: "\\b(default|macdef)\\b",
    },
  ],
};

export default [netrc];
