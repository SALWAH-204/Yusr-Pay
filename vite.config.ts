import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [
    {
      name: "figma-export-assets",
      enforce: "pre",
      resolveId(id) {
        if (!id.startsWith("figma:asset/")) return null;
        const name = id.slice("figma:asset/".length);
        if (!/^[a-zA-Z0-9._-]+$/.test(name)) return null;
        const original = fileURLToPath(new URL("./assets/figma/" + name, import.meta.url));
        return existsSync(original) ? original : fileURLToPath(new URL("./assets/figma/placeholder.svg", import.meta.url));
      },
    },
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: [
      { find: /^(@[^/]+\/[^/@]+|[^/@]+)@\d[^/]*(\/.*)?$/, replacement: "$1$2" },
    ],
  },
});
