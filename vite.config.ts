import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

export default defineConfig({
  server: { port: 4321, strictPort: true, watch: { ignored: ["**/.output/**"] } },
  plugins: [
    tailwindcss(),
    svgr(),
    tanstackStart({ importProtection: { behavior: "error" } }),
    nitro({
      preset: "node-server",
      plugins: ["./src/data/public-site.server.ts"],
      prerender: { routes: ["/", "/about", "/services"], failOnError: true },
    }),
    viteReact(),
  ],
});
