// Base-path-aware internal links. GitHub Pages project sites live under
// /<repo>/, so every internal href must go through this helper.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path.startsWith('/')) path = '/' + path;
  return base + path;
}
