"use client";

import { useMemo, type CSSProperties, type FC, type ReactNode } from "react";

import { getHighlighter, type HighlightLanguage, resolveLanguage } from "./highlighter";
import theme from "./theme";

export type { HighlightLanguage };

export interface HighlightProps {
  /** The code, as it should be copied. */
  code: string;
  /**
   * Its language, by name or a code fence's alias: `shell`, `nix`, `yaml`
   * and the rest built in, or one the site's config lists.
   * `text` for plain output, and for a language that isn't known.
   */
  lang: HighlightLanguage;
}

// Shiki's FontStyle flags, which its types declare but don't export.
const ITALIC = 1;
const BOLD = 2;

function tokenStyle(color: string | undefined, fontStyle = 0): CSSProperties {
  return {
    color,
    fontStyle: fontStyle & ITALIC ? "italic" : undefined,
    fontWeight: fontStyle & BOLD ? "bold" : undefined,
  };
}

/**
 * The code's lines, each its tokens as colored spans, for a component that
 * lays out lines itself, as `CodeBlock` does for line numbers. Without a
 * language, each line is its plain text.
 */
export function useHighlightedLines(
  code: string,
  lang: HighlightLanguage | undefined,
): ReactNode[] {
  return useMemo(() => {
    if (lang === undefined) {
      return code.split("\n");
    }
    const shiki = getHighlighter();
    const lines = shiki.codeToTokensBase(code, {
      lang: resolveLanguage(shiki, lang),
      theme: theme.name,
    });
    return lines.map((line) =>
      line.map((token, index) => (
        <span key={index} style={tokenStyle(token.color, token.fontStyle)}>
          {token.content}
        </span>
      )),
    );
  }, [code, lang]);
}

/**
 * Code colored in the brand's syntax colors, which follow the color
 * scheme. It renders the tokens alone, as spans: put it in your own `<code>`
 * (and `<pre>`, for a block), which set the font and the frame.
 */
const Highlight: FC<HighlightProps> = ({ code, lang }) => {
  const lines = useHighlightedLines(code, lang);

  return lines.map((line, index) => (
    // Lines in order, and never reordered: the index is the line.
    <span key={index}>
      {index > 0 && "\n"}
      {line}
    </span>
  ));
};

export default Highlight;
