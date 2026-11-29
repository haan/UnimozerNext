import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(import.meta.dirname, "src") },
      // Monaco imports a vendored copy here. Use the sanitizer pinned in package.json.
      { find: "./dompurify/dompurify.js", replacement: "dompurify" },
      {
        find: /^monaco-themes\/themes/,
        replacement: path.resolve(import.meta.dirname, "node_modules/monaco-themes/themes")
      }
    ]
  },
  clearScreen: false,
  server: {
    port: 5173,
    strictPort: true
  }
});
