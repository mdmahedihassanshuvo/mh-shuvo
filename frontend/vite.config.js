import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const projectDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ command, mode }) => {
  const isGhPages = mode === "ghpages";

  return {
    base: isGhPages
      ? process.env.PAGES_BASE_PATH || "/"
      : command === "build"
        ? "/static/portfolio/"
        : "/",
    plugins: [react()],
    build: {
      outDir: isGhPages
        ? path.resolve(projectDir, "dist")
        : path.resolve(projectDir, "../backend/static/portfolio"),
      emptyOutDir: true,
    },
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        "/api": "http://127.0.0.1:8000",
      },
    },
  };
});
