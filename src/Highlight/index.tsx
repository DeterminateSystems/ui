import { useMemo, type CSSProperties, type FC } from "react";

import {
  getHighlighter,
  type HighlightLanguage,
  resolveLanguage,
} from "./highlighter";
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
 * Code coloured in the brand's syntax colours, which follow the color
 * scheme. It renders the tokens alone, as spans: put it in your own `<code>`
 * (and `<pre>`, for a block), which set the font and the frame.
 */
const Highlight: FC<HighlightProps> = ({ code, lang }) => {
  const lines = useMemo(() => {
    const shiki = getHighlighter();
    return shiki.codeToTokensBase(code, {
      lang: resolveLanguage(shiki, lang),
      theme: theme.name,
    });
  }, [code, lang]);

  return lines.map((line, index) => (
    // Lines in order, and never reordered: the index is the line.
    <span key={index}>
      {index > 0 && "\n"}
      {line.map((token, tokenIndex) => (
        <span key={tokenIndex} style={tokenStyle(token.color, token.fontStyle)}>
          {token.content}
        </span>
      ))}
    </span>
  ));
};

export default Highlight;
