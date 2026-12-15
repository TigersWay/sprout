// Feeds are read outside the site: turn root-relative links/images into absolute ones
// href="/fr/docs/" → href="https://example.com/fr/docs/"
export const absoluteUrls = (html, base) => html.replace(/\b(href|src)="\/(?!\/)/g, `$1="${base}/`);
