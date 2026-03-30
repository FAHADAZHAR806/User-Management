import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // ── Plugins ──────────────────────────────────────────────────────────────
  plugins: [react()],

  // ── Dev Server ───────────────────────────────────────────────────────────
  server: {
    port: 5173, // default port
    open: true, // auto-open browser on npm run dev
    strictPort: false, // if 5173 is taken, try next available port

    // CORS headers for local dev
    cors: true,

    // Proxy: all /api/* requests are forwarded to dummyjson server-side,
    // bypassing browser network blocks (ERR_CONNECTION_RESET fix)
    proxy: {
      "/api": {
        target: "https://dummyjson.com",
        changeOrigin: true, // sets Host header to match target
        secure: true, // verify SSL certificate
        rewrite: (path) => path.replace(/^\/api/, ""),
        // Log proxy activity in terminal (helpful for debugging)
        configure: (proxy) => {
          proxy.on("error", (err) => {
            console.error("[proxy error]", err.message);
          });
          proxy.on("proxyReq", (_, req) => {
            console.log("[proxy →]", req.method, req.url);
          });
          proxy.on("proxyRes", (res, req) => {
            console.log("[proxy ←]", res.statusCode, req.url);
          });
        },
      },
    },
  },

  // ── Preview (npm run preview) ─────────────────────────────────────────────
  preview: {
    port: 4173,
    open: true,
  },

  // ── Build ─────────────────────────────────────────────────────────────────
  build: {
    outDir: "dist",
    sourcemap: false, // set true if you need source maps in prod
    minify: "esbuild", // fast minification
    target: "es2015", // browser compatibility target
    chunkSizeWarningLimit: 600, // KB before Vite warns about large chunks
    rollupOptions: {
      output: {
        // Split vendor libs into separate chunk for better caching
        manualChunks: {
          vendor: ["react", "react-dom"],
          router: ["react-router-dom"],
          http: ["axios"],
          toast: ["react-hot-toast"],
        },
      },
    },
  },

  // ── Path Aliases ──────────────────────────────────────────────────────────
  // Lets you import like:  import X from '@/components/X'
  resolve: {
    alias: {
      "@": "/src",
    },
  },

  // ── CSS ───────────────────────────────────────────────────────────────────
  css: {
    devSourcemap: true, // CSS source maps in dev tools
  },

  // ── Env variable prefix ───────────────────────────────────────────────────
  // Variables in .env that start with VITE_ are exposed to the client
  envPrefix: "VITE_",
});
