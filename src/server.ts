import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Old wongbros.com pages, mapped permanently to their new homes. The browser keeps any #fragment across the
// redirect; /cold-rooms and /technical resolve the old fragments (e.g. #flight-kitchen) client-side.
const LEGACY: Record<string, string> = {
  "/index.html": "/",
  "/index.php": "/",
  "/about-us.html": "/about",
  "/type-of-cold-rooms.html": "/cold-rooms",
  "/panels.html": "/technical#panels",
  "/doors.html": "/doors",
  "/industrial-refrigeration-projects.html": "/projects",
  "/contact-us.html": "/contact",
};

const SITEMAP_PATHS = ["/", "/cold-rooms", "/warehouses", "/refrigeration-systems", "/applications", "/specialist", "/technical", "/projects", "/about", "/contact"];

function legacyRedirect(url: URL): Response | null {
  const target = LEGACY[url.pathname.toLowerCase()];
  if (!target) return null;
  return new Response(null, { status: 301, headers: { location: target } });
}

async function sitemap(url: URL): Promise<Response> {
  const { SITE_URL } = await import("./components/home/site");
  const { PROJECTS } = await import("./components/site/content");
  const paths = [...SITEMAP_PATHS, ...PROJECTS.map((p) => `/projects/${p.id}`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join("\n")}\n</urlset>\n`;
  void url;
  return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      const legacy = legacyRedirect(url);
      if (legacy) return legacy;
      if (url.pathname === "/sitemap.xml") return await sitemap(url);
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
