// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// PAGES_BASE is set for the GitHub Pages build (e.g. /wong-brothers/). Locally the site serves from /.
const base = process.env["PAGES_BASE"] || "/";

export default defineConfig({
  vite: { base },
  tanstackStart: {
    router: { basepath: base },
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  // Standalone Node.js HTTP server for self-hosting (e.g. Hostinger): `node .output/server/index.mjs`
  // listens on process.env.PORT / process.env.HOST (defaults 3000 / 0.0.0.0).
  // Lovable's own build environment overrides this preset for its hosting.
  nitro: { preset: "node_server" },
});
