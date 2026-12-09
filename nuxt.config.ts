export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: false },

  css: ["@mdi/font/css/materialdesignicons.css", "~/assets/scss/style.scss"],

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      titleTemplate: "%s · cmmdr.studio",
      title: "cmmdr.studio",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "format-detection", content: "telephone=no" },
        {
          name: "description",
          content:
            "Charmyne Mamador — information designer, visualization developer and product manager.",
        },
        { property: "og:site_name", content: "cmmdr.studio" },
        { property: "og:type", content: "website" },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap",
        },
      ],
    },
  },

  modules: ["vuetify-nuxt-module"],

  components: [{ path: "~/components", pathPrefix: false }],

  vuetify: {
    moduleOptions: {
      styles: { configFile: "assets/settings.scss" },
    },
    vuetifyOptions: {
      theme: {
        defaultTheme: "light",
        themes: {
          light: {
            dark: false,
            colors: {
              background: "#ffffff",
              surface: "#ffffff",
              primary: "#316ce8",
              secondary: "#607df9",
              accent: "#607df9",
              info: "#0164d3",
              success: "#2cdd9b",
              warning: "#fec500",
              error: "#ff4d7e",
            },
          },
        },
      },
      icons: { defaultSet: "mdi" },
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/"],
    },
  },
});
