// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: "Mouv'Enfants",
      meta: [{ name: 'description', content: "Site Mouv'Enfants" }],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
      htmlAttrs: { lang: 'fr' },
    },
  },

  // Règles de route
  routeRules: {
    '/_nuxt/**': {
      headers: { 'cache-control': 'public, max-age=31536000, immutable' },
    },
    // La prévisualisation ne doit jamais être mise en cache ni indexée
    '/preview': {
      headers: {
        'cache-control': 'no-store, private',
        'x-robots-tag': 'noindex, nofollow',
      },
    },
    // TODO : activer le cache SWR une fois le site en place
    // '/': { swr: 3600 },
  },

  // Modules
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@kgierke/nuxt-basic-auth',
    'nuxt-vitalizer',
  ],

  vitalizer: {
    disablePrefetchLinks: 'dynamicImports',
  },

  devtools: { enabled: process.env.NODE_ENV === 'development' },

  runtimeConfig: {
    // Identifiants du basic auth du BO (utilisés pour lire le sitemap WordPress)
    wpUser: process.env.BASIC_USER,
    wpPwd: process.env.BASIC_PWD,
    public: {
      apiUrl: process.env.API_URL,
      baseUrl: process.env.BASE_URL,
    },
  },

  image: {
    domains: process.env.API_DOMAIN ? [process.env.API_DOMAIN] : [],
    format: ['webp', 'avif'],
    quality: 80,
    provider: 'ipx',
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },

  css: ['~/assets/scss/main.scss', '~/assets/scss/base/_fonts.scss'],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/scss/utils/variables.scss" as *;
            @use "~/assets/scss/utils/mixins.scss" as *;
            @use "~/assets/scss/utils/placeholdersSelectors.scss" as *;`,
        },
      },
    },
  },

  // Tous les composants sont globaux et appelés sans préfixe de dossier (<SILink>, <PageBuilder>...)
  components: [
    {
      path: '~/components',
      pathPrefix: false,
      global: true,
    },
  ],

  vue: {
    compilerOptions: {
      isCustomElement: tag => tag.startsWith('swiper-'),
    },
  },

  basicAuth: {
    enabled: process.env.BASIC_ENABLED === 'true',
    users: [
      {
        username: process.env.BASIC_USER || '',
        password: process.env.BASIC_PWD || '',
      },
    ],
  },
})
