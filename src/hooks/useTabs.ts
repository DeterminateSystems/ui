import { useId, useRef, type KeyboardEvent } from "react";

/**
 * The behaviour of a row of tabs, per the ARIA tabs pattern, with no
 * markup or styles of its own: spread its props onto your elements.
 *
 * - One tab is in the tab order at a time (the selected one); Tab itself
 *   moves on past the row.
 * - The arrow keys, Home and End move between the tabs and select the one
 *   they land on.
 * - Each tab and its panel point at each other by id; a panel that isn't
 *   selected is `hidden`.
 *
 * @param keys One per tab, in order. Strings that are unique in the row.
 * @param selected The selected tab's key.
 * @param onSelect Called with a tab's key when it's chosen.
 */
function useTabs<K extends string>(
  keys: readonly K[],
  selected: K,
  onSelect: (key: K) => void,
) {
  const id = useId();
  const refs = useRef(new Map<K, HTMLElement>());

  const slug = (key: K) => key.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const tabId = (key: K) => `${id}-tab-${slug(key)}`;
  const panelId = (key: K) => `${id}-panel-${slug(key)}`;

  function onKeyDown(event: KeyboardEvent, key: K) {
    const index = keys.indexOf(key);
    const last = keys.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = index === last ? 0 : index + 1;
        break;
      case "ArrowLeft":
        next = index === 0 ? last : index - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    const target = keys[next];
    onSelect(target);
    refs.current.get(target)?.focus();
  }

  return {
    /** For the element around the tabs. */
    tabListProps: (label: string) =>
      ({ role: "tablist", "aria-label": label }) as const,

    /** For a tab: a `<button>`. */
    tabProps: (key: K) => {
      const isSelected = key === selected;
      return {
        type: "button",
        role: "tab",
        id: tabId(key),
        "aria-selected": isSelected,
        "aria-controls": panelId(key),
        tabIndex: isSelected ? 0 : -1,
        onClick: () => onSelect(key),
        onKeyDown: (event: KeyboardEvent) => onKeyDown(event, key),
        ref: (element: HTMLElement | null) => {
          if (element) refs.current.set(key, element);
          else refs.current.delete(key);
        },
      } as const;
    },

    /** For a tab's panel. */
    panelProps: (key: K) =>
      ({
        role: "tabpanel",
        id: panelId(key),
        "aria-labelledby": tabId(key),
        hidden: key !== selected,
      }) as const,
  };
}

export default useTabs;
