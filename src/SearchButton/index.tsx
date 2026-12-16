"use client";

import type { FC } from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";

import Button from "../Button";

export interface SearchButtonProps {
  /** Opens the site's search. */
  onClick: () => void;
}

/** A magnifying glass that opens the site's search, the twin of `ColorSchemeToggle`. */
const SearchButton: FC<SearchButtonProps> = ({ onClick }) => (
  <Button
    variant="ghost"
    onClick={onClick}
    aria-label="Search"
    title="Search"
    icon={<HiMagnifyingGlass />}
  />
);

export default SearchButton;
