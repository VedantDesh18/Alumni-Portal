import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig(({ mode }) => ({
  base: mode === "production" ? process.env.VITE_APP_BASE || "/" : "/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./frontend/src"),
      "@app": path.resolve(__dirname, "./frontend/src/app"),
      "@api": path.resolve(__dirname, "./frontend/src/api"),
      "@routes": path.resolve(__dirname, "./frontend/src/routes"),
      "@layouts": path.resolve(__dirname, "./frontend/src/layouts"),
      "@features": path.resolve(__dirname, "./frontend/src/features"),
      "@shared": path.resolve(__dirname, "./frontend/src/shared"),
      "@context": path.resolve(__dirname, "./frontend/src/context"),
      "@styles": path.resolve(__dirname, "./frontend/src/styles"),
    },
  },
}));
