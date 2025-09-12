import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/Task-app/",
  test: {
    globals: true,
    environment: "happy-dom",
    setupFiles: "./src/setupTest.js",
  },
});
