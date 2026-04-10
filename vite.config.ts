import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  // Use relative asset paths so the app works when deployed under a sub-path
  // (e.g. GitHub Pages /project-name/).
  base: "./",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
    proxy: {
      // Proxy API calls in dev to avoid browser CORS
      "/api/properties": {
        target: "https://script.google.com",
        changeOrigin: true,
        rewrite: (path) =>
          // Replace "/api/properties" with your deployed Web App path
          path.replace(
            /^\/api\/properties/,
            // TODO: put your own deployed Web App path here (from "Deploy → Manage deployments → Web app")
            "/macros/s/AKfycbwYourDeploymentIdHere/exec"
          ),
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        navigateFallback: "/index.html",
      },
      manifest: {
        name: "Dayim Marketing — Premium Real Estate in Pakistan",
        short_name: "Dayim Marketing",
        description:
          "Discover luxury properties in Pakistan's most sought-after locations. Premium villas, apartments, and homes.",
        theme_color: "#020817",
        background_color: "#020817",
        display: "standalone",
        orientation: "portrait",
        start_url: "./",
        icons: [
          {
            src: "icons/web-app-manifest-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icons/web-app-manifest-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
