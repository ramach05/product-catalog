import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  // На GitHub Pages сайт открывается из подкаталога /product-catalog/.
  base: process.env.GITHUB_ACTIONS ? "/product-catalog/" : "/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    proxy: {
      "/api/dummyjson": {
        target: "https://dummyjson.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/dummyjson/, ""),
      },
    },
  },
});
