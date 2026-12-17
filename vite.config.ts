import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Static site. `npm run build` = client bundle + SSR bundle + scripts/prerender.mjs,
// which writes real HTML for every page into dist/. Owner placeholders: src/config/site.ts.
export default defineConfig({
  plugins: [react()],
  server: { port: 1422, strictPort: true },
  preview: { port: 1423, strictPort: true },
  build: {
    target: "es2020",
    sourcemap: false,
    assetsInlineLimit: 0,
    // Read by scripts/prerender.mjs to preload each page's language chunk (then deleted).
    manifest: true,
  },
});
