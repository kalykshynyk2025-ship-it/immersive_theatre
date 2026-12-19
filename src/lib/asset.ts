/**
 * Prefixes root-relative public asset paths (e.g. "/photos/...") with Vite's
 * configured BASE_URL so assets load both at root ("/" on Vercel) and on
 * subpaths (e.g. "/immersive_theatre/" on GitHub Pages / GitVerse Pages).
 */
export function assetUrl(path: string): string {
  if (!path || /^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (normalizedBase !== '/' && path.startsWith(normalizedBase)) {
    return path;
  }
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
