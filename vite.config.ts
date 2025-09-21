// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Hinweis für GitHub Pages:
// - Repo "SFDataHub/test"  -> base: "/test/"
// - Repo "SFDataHub/beta"  -> base: "/beta/"
// - Repo "sfdatahub.github.io" (User/Org Page, Root) -> base: "/"

export default defineConfig({
  plugins: [react()],
  publicDir: "public",
  base: "/test/",
  build: {
    outDir: "dist",
    emptyOutDir: true
  },
  server: {
    port: 5173,
    open: false
  },
  preview: {
    port: 4173
  }
});
