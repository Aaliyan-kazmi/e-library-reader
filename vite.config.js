import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // Any request starting with /api will be forwarded to your PHP server
      "/api": {
        target: "https://techrevivals.net",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""), // removes /api from request
      },
    },
  },
})
