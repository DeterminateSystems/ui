"use client";

import * as stylex from "@stylexjs/stylex";
import { type FC, useEffect, useState } from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";

import Button from "../Button";
import Kbd from "../Kbd";
import { a11y } from "../theme/styles";
import { media } from "../theme/tokens.stylex";

const styles = stylex.create({
  narrow: {
    display: { default: "inline-flex", [media.lg]: "none" },
  },
  wide: {
    display: { default: "none", [media.lg]: "inline-flex" },
  },
});

export interface SearchButtonProps {
  /** Opens the site's search. */
  onClick: () => void;
  /**
   * From `lg` up, a pill with the shortcut that opens search too: ⌘ K on a Mac, Ctrl K elsewhere,
   * as `SearchDialog` answers to.
   */
  shortcut?: boolean;
}

/** A magnifying glass that opens the site's search, the twin of `ColorSchemeToggle`. */
const SearchButton: FC<SearchButtonProps> = ({ onClick, shortcut = false }) => {
  // Only the browser knows the platform, so the keys appear once the page is up.
  const [mac, setMac] = useState<boolean>();
  useEffect(() => {
    if (shortcut) {
      setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    }
  }, [shortcut]);

  const icon = (
    <Button
      variant="ghost"
      onClick={onClick}
      aria-label="Search"
      aria-keyshortcuts={shortcut ? "Meta+K Control+K" : undefined}
      title="Search"
      icon={<HiMagnifyingGlass />}
    />
  );

  if (!shortcut) {
    return icon;
  }

  return (
    <>
      <span {...stylex.props(styles.narrow)}>{icon}</span>
      <span {...stylex.props(styles.wide)}>
        <Button
          variant="outline"
          onClick={onClick}
          aria-keyshortcuts="Meta+K Control+K"
          icon={<HiMagnifyingGlass />}
        >
          {/* In the content, not a label, so its name holds the keys it shows: "Search ⌘ K". */}
          <span {...stylex.props(a11y.visuallyHidden)}>Search</span>
          {mac === undefined ? null : (
            <Kbd.Group>
              {mac ? <Kbd name="command" /> : <Kbd>Ctrl</Kbd>}
              <Kbd>K</Kbd>
            </Kbd.Group>
          )}
        </Button>
      </span>
    </>
  );
};

export default SearchButton;
