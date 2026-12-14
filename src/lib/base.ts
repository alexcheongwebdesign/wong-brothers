// Site base path: "/" locally, "/<repo>/" on GitHub Pages (set by PAGES_BASE at build time).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix a root-relative public path (e.g. "/images/x.jpg") with the site base path. */
export const asset = (path: string) => (path.startsWith("/") ? BASE + path : path);
