/**
 * Only the home page is live for now — every other route is being built out.
 * Flip this back to `true` (or add specific paths) once a page is ready to link to.
 */
export function isRouteEnabled(href: string) {
  return href === "/" || href.startsWith("#") || href.startsWith("/#");
}
