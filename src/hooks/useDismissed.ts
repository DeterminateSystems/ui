"use client";

import { useCallback, useSyncExternalStore } from "react";

import { DISMISSED_PREFIX } from "../dismissed-steps";

const EVENT = "determinate-ui:dismiss";

function storageKey(id: string): string {
  return `${DISMISSED_PREFIX}${id}`;
}

// For when storage can't be written: dismissed until the page reloads.
const session = new Set<string>();

function read(id: string | undefined): boolean {
  if (id === undefined) {
    return false;
  }
  if (session.has(id)) {
    return true;
  }
  try {
    return localStorage.getItem(storageKey(id)) !== null;
  } catch {
    return false;
  }
}

/**
 * Drops `dismissedStepsScript`'s rule for `id`, which would otherwise hide it until the page
 * reloads.
 */
function unhide(id: string): void {
  const selector = `[data-dismissed-step="${CSS.escape(id)}"]`;
  for (const style of document.querySelectorAll<HTMLStyleElement>("style[data-dismissed-steps]")) {
    const rules = style.sheet?.cssRules ?? [];
    for (let i = rules.length - 1; i >= 0; i--) {
      const rule = rules[i];
      if (rule instanceof CSSStyleRule && rule.selectorText === selector) {
        style.sheet?.deleteRule(i);
      }
    }
  }
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/**
 * Whether `id` has been dismissed, in localStorage, a function that dismisses it, and one that
 * undoes that. Without an `id`, never.
 */
export default function useDismissed(id: string | undefined): [boolean, () => void, () => void] {
  const dismissed = useSyncExternalStore(
    subscribe,
    () => read(id),
    () => false,
  );

  const dismiss = useCallback(() => {
    if (id === undefined) {
      return;
    }
    try {
      localStorage.setItem(storageKey(id), new Date().toISOString());
    } catch {
      session.add(id);
    }
    window.dispatchEvent(new Event(EVENT));
  }, [id]);

  const restore = useCallback(() => {
    if (id === undefined) {
      return;
    }
    session.delete(id);
    unhide(id);
    try {
      localStorage.removeItem(storageKey(id));
    } catch {
      // Nothing kept to remove.
    }
    window.dispatchEvent(new Event(EVENT));
  }, [id]);

  return [dismissed, dismiss, restore];
}
