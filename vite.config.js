// Vite ki configuration import ki
import { defineConfig } from "vite";

// React plugin import kiya
import react from "@vitejs/plugin-react";

// Tailwind Vite plugin import kiya
import tailwindcss from "@tailwindcss/vite";

// Final configuration
export default defineConfig({
  plugins: [
    react(), // React support
    tailwindcss(), // Tailwind support
  ],
});