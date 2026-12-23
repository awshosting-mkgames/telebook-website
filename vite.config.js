import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Dev me /api live backend par proxy hota hai (CORS ka jhanjhat nahi).
    // Local backend chahiye to: API_PROXY=http://localhost:5000 npm run dev
    proxy: {
      "/api": { target: process.env.API_PROXY || "https://api.telebookservices.com", changeOrigin: true },
    },
  },
});
