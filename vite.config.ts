import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { cleanSiteUrl } from "./src/lib/site-url";

/** Shared links show a picture only when it has a full web address, so that comes from VITE_SITE_URL. */
const linkPreview = (url: string): Plugin => ({
  name: "link-preview",
  transformIndexHtml: () => [
    { tag: "meta", attrs: { property: "og:image", content: `${url}/og-image.jpg` } },
    ...(url ? [{ tag: "meta", attrs: { property: "og:url", content: `${url}/` } }] : []),
  ],
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    linkPreview(cleanSiteUrl(loadEnv(mode, __dirname).VITE_SITE_URL)),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
