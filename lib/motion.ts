/**
 * Runs in <head>, before anything is painted. Turns the motion on, and the opening animation for the first page
 * of a visit. If the site's own script never arrives, it turns both off again so nothing stays hidden.
 */
export const beforePaint = `(function (page) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  page.motion = '';
  try {
    if (!sessionStorage.getItem('opened') && !location.hash) page.intro = '';
    sessionStorage.setItem('opened', '1');
  } catch (e) {}
  setTimeout(function () { if (!('ready' in page)) { delete page.motion; delete page.intro; } }, 5000);
})(document.documentElement.dataset);`;

/** Sent to an element as it comes into view. */
export const SEEN = "seen";
