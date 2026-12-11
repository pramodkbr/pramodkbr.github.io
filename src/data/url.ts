// Builds internal links that work under any GitHub Pages base path.
// BUILD_FORMAT=file produces flat relative links for the offline preview.
const fileFormat = process.env.BUILD_FORMAT === 'file';
const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

export function url(path = ''): string {
  const [page, hash] = path.replace(/^\//, '').split('#');
  const h = hash ? `#${hash}` : '';
  if (fileFormat) return (page ? `${page}.html` : 'index.html') + h;
  return base + (page ? `${page}/` : '') + h;
}

export function asset(path: string): string {
  const clean = path.replace(/^\//, '');
  return fileFormat ? clean : base + clean;
}
