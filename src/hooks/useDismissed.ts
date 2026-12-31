"use client";

import { useCallback, useSyncExternalStore } from "react";

import { DISMISSED_PREFIX } from "../dismissed";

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

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/**
 * Whether `id` has been dismissed, in localStorage, and a function that dismisses it. Without an
 * `id`, never.
 */
export default function useDismissed(id: string | undefined): [boolean, () => void] {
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

  return [dismissed, dismiss];
}
