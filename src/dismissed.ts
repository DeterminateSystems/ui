/*
  What a reader has dismissed, as `useDismissed` keeps it: one key in
  localStorage per id, `dismissed:<id>`. A banner or a callout carries its id
  as `data-dismiss-id`.
*/

export const DISMISSED_PREFIX = "dismissed:";

/**
 * For every site's `<head>`: hides whatever the reader has dismissed before
 * the first paint, so a page rendered ahead of time (where it isn't known)
 * doesn't flash it. It adds a rule hiding each dismissed id's element.
 */
export const dismissedScript = `(function () {
  var rules = "";
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key && key.indexOf("dismissed:") === 0) {
        rules += '[data-dismiss-id="' + CSS.escape(key.slice(10)) + '"]{display:none!important}';
      }
    }
  } catch (e) {}
  if (rules) {
    var style = document.createElement("style");
    style.textContent = rules;
    document.head.appendChild(style);
  }
})();`;
