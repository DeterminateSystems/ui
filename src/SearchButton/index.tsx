"use client";

import { Button } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";
import { LuSearch } from "react-icons/lu";

import { control, focusRing, iconButton, transition } from "../theme/styles";

export interface SearchButtonProps {
  /** Opens the site's search. */
  onClick: () => void;
}

/** A magnifying glass that opens the site's search, the twin of `ColorSchemeToggle`. */
const SearchButton: FC<SearchButtonProps> = ({ onClick }) => (
  <Button
    onClick={onClick}
    aria-label="Search"
    title="Search"
    {...stylex.props(
      control.reset,
      transition.colors,
      focusRing.offset,
      iconButton.button,
    )}
  >
    <LuSearch aria-hidden="true" {...stylex.props(iconButton.icon)} />
  </Button>
);

export default SearchButton;
