
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react-markdown") ||
                id.includes("remark-gfm")) {
              return "markdown";
            }

            if (id.includes("lucide-react")) {
              return "icons";
            }

            if (id.includes("react")) {
              return "react-vendor";
            }

            if (id.includes("@supabase")) {
              return "supabase";
            }
          }
        }
      }
    }
  }
});