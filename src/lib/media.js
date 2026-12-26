/**
 * Images picked in the CMS are stored as paths from the site root, such as "/uploads/sofa.png".
 * This prefixes Vite's `base` so they still load if the site is served from a sub-folder.
 */
export function mediaUrl(path) {
  if (!path || !path.startsWith('/')) return path;
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
}
