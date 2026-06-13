// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import react from "@astrojs/react";
import vue from "@astrojs/vue";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  security: {
    actionBodySizeLimit: 20 * 1024 * 1024,
  },
  output: "server",
  integrations: [react(), vue()],
  adapter: vercel(),
});