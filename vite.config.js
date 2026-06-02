import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/",
  plugins: [tailwindcss(), react()],
  server: {
    headers: {
      "Permissions-Policy": "compute-pressure=(self)",
    },
  },
  preview: {
    headers: {
      "Permissions-Policy": "compute-pressure=(self)",
    },
  },
});
