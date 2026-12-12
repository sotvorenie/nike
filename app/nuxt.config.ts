import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  runtimeConfig: {
    secretKey: process.env.SECRET_KEY,
      yookassa: {
          shopId: process.env.YOOKASSA_SHOP_ID,
          secretKey: process.env.YOOKASSA_SECRET_KEY,
      },
  },
  devtools: { enabled: true },
    modules: [
        '@pinia/nuxt',
        '@nuxt/image',
        '@vueuse/nuxt',
    ],
    css: [
        'swiper/css',
        'swiper/css/pagination',
        'swiper/css/navigation',
        '@fancyapps/ui/dist/fancybox/fancybox.css',
        '~/assets/styles/global.css',
        '~/assets/styles/main.scss',
    ],
    vite: {
        plugins: [
            tailwindcss(),
        ],
    },
    app: {
        pageTransition: { name: 'page', mode: 'out-in' },
    },
})
