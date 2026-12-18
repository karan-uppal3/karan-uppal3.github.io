import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// GitHub Pages serves public/move/index.html at /move/; do the same in dev.
const serveMovePage: Plugin = {
  name: "serve-move-page",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url === "/move" || req.url === "/move/") req.url = "/move/index.html";
      next();
    });
  },
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  base: '/',
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    serveMovePage,
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
