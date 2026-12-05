import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("/node_modules/")) return;
          if (id.includes("/@mui/") || id.includes("/@emotion/")) {
            return "ui-vendor";
          }
          if (id.includes("/react-slick/") || id.includes("/slick-carousel/")) {
            return "carousel-vendor";
          }
          if (id.includes("/motion/")) return "motion-vendor";
          if (
            id.includes("/react/") ||
            id.includes("/react-dom/") ||
            id.includes("/scheduler/")
          ) {
            return "react-vendor";
          }
        },
      },
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5175,
    strictPort: true,
    watch: {
      usePolling: true,
      interval: 1000,
    },
  },
});
