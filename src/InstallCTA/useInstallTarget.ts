import { useEffect, useState } from "react";

import { INSTALL_TARGET_SLUGS } from "./script";
import { detectInstallTarget, parseInstallTarget } from "./types";
import type { InstallTarget } from "./types";

/** The reader's choice stored under `key`, if it's one of `allowed`. */
export function readStored<T extends InstallTarget>(
  key: string | undefined,
  allowed: readonly T[],
): T | undefined {
  if (key === undefined) {
    return undefined;
  }
  try {
    const target = parseInstallTarget(localStorage.getItem(key));
    return allowed.find((candidate) => candidate === target);
  } catch {
    // Private browsing: the choice just won't stick.
    return undefined;
  }
}

/**
 * The reader's remembered choice under `storageKey`, or else the guess from
 * their user agent, or else `allowed[0]`.
 */
export function rememberedTarget<T extends InstallTarget>(
  allowed: readonly T[],
  storageKey: string | undefined,
): T {
  const detected = detectInstallTarget();
  return (
    readStored(storageKey, allowed) ??
    allowed.find((candidate) => candidate === detected) ??
    allowed[0]
  );
}

function store(key: string | undefined, target: InstallTarget) {
  if (key === undefined) {
    return;
  }
  try {
    localStorage.setItem(key, target);
  } catch {
    // As above.
  }
}

/**
 * Which install target to show, and how to change it.
 *
 * The first render is `allowed[0]`, or `initial` when it's given and
 * allowed, so the server and the client agree. Without `initial`, once
 * mounted it switches to the reader's remembered choice (with a
 * `storageKey`), or else to the guess from their user agent. Choosing a
 * target remembers it under `storageKey`, and sets `data-install-target`
 * on `<html>`, as the head script does.
 *
 * @param allowed The targets that can be shown, the default first.
 */
function useInstallTarget<T extends InstallTarget>(
  allowed: readonly T[],
  { initial, storageKey }: { initial?: InstallTarget; storageKey?: string },
): [T, (target: T) => void] {
  const isAllowed = (target: InstallTarget | undefined): target is T =>
    allowed.some((candidate) => candidate === target);

  const [target, setTarget] = useState<T>(() => (isAllowed(initial) ? initial : allowed[0]));

  useEffect(() => {
    if (isAllowed(initial)) {
      return;
    }

    setTarget(rememberedTarget(allowed, storageKey));
    // `allowed` is a constant in practice; a new array each render
    // shouldn't re-run the guess.
  }, [initial, storageKey]);

  function choose(next: T) {
    setTarget(next);
    store(storageKey, next);
    document.documentElement.setAttribute("data-install-target", INSTALL_TARGET_SLUGS[next]);
  }

  return [target, choose];
}

export default useInstallTarget;
