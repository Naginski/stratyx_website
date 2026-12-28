import { defineConfig, type Plugin } from "vite";
import { cases } from "./src/lib/cases";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

// Copies dist/index.html to dist/404.html so static hosts (GitHub Pages, S3,
// Cloudflare Pages, Netlify) serve the SPA on deep links / refresh.
function spaFallback(): Plugin {
  return {
    name: "spa-404-fallback",
    apply: "build",
    writeBundle(options) {
      const out = options.dir ?? path.resolve(__dirname, "dist");
      const index = path.join(out, "index.html");
      const notFound = path.join(out, "404.html");
      if (fs.existsSync(index)) {
        fs.copyFileSync(index, notFound);

        // Serve direct case links even when the host has no SPA rewrite rule.
        for (const { id } of cases) {
          if (!/^[a-z0-9-]+$/.test(id)) throw new Error("Invalid case slug");
          const folder = path.join(out, "cases", id);
          fs.mkdirSync(folder, { recursive: true });
          fs.copyFileSync(index, path.join(folder, "index.html"));
        }
      }
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    tailwindcss(),
    mode === "development" && componentTagger(),
    spaFallback(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
}));

