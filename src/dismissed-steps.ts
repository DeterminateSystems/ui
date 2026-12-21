/** Where `useDismissed` keeps a dismissal in localStorage: `dismissed:<id>`. */
export const DISMISSED_PREFIX = "dismissed:";

/** For a site's `<head>`: hides each dismissed step's content before the first paint. */
export const dismissedStepsScript = `(function () {
  var rules = "";
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key && key.indexOf("dismissed:") === 0) {
        rules += '[data-dismissed-step="' + CSS.escape(key.slice(10)) + '"]{display:none!important}';
      }
    }
  } catch (e) {}
  if (rules) {
    var style = document.createElement("style");
    style.setAttribute("data-dismissed-steps", "");
    style.textContent = rules;
    document.head.appendChild(style);
  }
})();`;
