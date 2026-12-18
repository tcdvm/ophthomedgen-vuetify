import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vuetify from "vite-plugin-vuetify";

const GA_ID = "G-C9H50HEG1L";

// Adds the Google Analytics tag to production builds only, so local
// `npm run dev` sessions don't show up in the stats.
function googleAnalytics() {
  return {
    name: "google-analytics",
    apply: "build",
    transformIndexHtml() {
      return [
        {
          tag: "script",
          attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}` },
          injectTo: "head-prepend"
        },
        {
          tag: "script",
          children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`,
          injectTo: "head-prepend"
        }
      ];
    }
  };
}

export default defineConfig({
  plugins: [vue(), vuetify({ autoImport: true }), googleAnalytics()]
});
