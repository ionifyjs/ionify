import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Tailwind goes through postcss.config.mjs, the same path Ionify uses.
export default defineConfig({
  plugins: [react()],
});
