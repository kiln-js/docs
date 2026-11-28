import { defineConfig, type PluginOption } from "vite";
import { md } from "@kiln-js/md";
import tailwindcss from "@tailwindcss/vite";

const mdPlugin = md({ dir: "app/pages", components: "app/markdown.tsx" }) as PluginOption;

export default defineConfig({
    plugins: [mdPlugin, tailwindcss()],
});