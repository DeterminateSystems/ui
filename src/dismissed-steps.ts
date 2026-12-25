/** Where `useDismissed` keeps a dismissal in localStorage: `dismissed:<id>`. */
export const DISMISSED_PREFIX = "dismissed:";

/** For a site's `<head>`: hides each dismissed step's content before the first paint. */
export const dismissedStepsScript = `(() => {
  try {
    const ids = Object.keys(localStorage)
      .filter((key) => key.startsWith("dismissed:"))
      .map((key) => CSS.escape(key.slice("dismissed:".length)));
    if (ids.length === 0) return;
    const style = document.createElement("style");
    style.id = "dismissed-steps";
    style.textContent = ids.map((id) => '[data-dismissed-step="' + id + '"]').join(",") + "{display:none}";
    document.head.append(style);
  } catch {}
})();`;
