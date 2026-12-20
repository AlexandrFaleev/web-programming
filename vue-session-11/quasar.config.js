import { defineConfig } from '#q-app'

export default defineConfig(() => {
  const apiUrl = process.env.API_URL || 'http://localhost:3000'
  return {
    htmlVariables: { apiOrigin: new URL(apiUrl).origin },
    boot: [],

    css: ['app.scss'],

    extras: ['roboto-font', 'material-icons'],

    build: {
      target: {},
      publicPath: process.env.PUBLIC_PATH || '/',
      defineEnv: { API_URL: apiUrl },

      vueRouterMode: 'hash'
    },

    devServer: {
      open: true
    },

    framework: {
      config: {},

      lang: 'ru',

      plugins: ['Dialog', 'Notify', 'LocalStorage']
    },

    animations: [],

    ssr: {
      prodPort: 3000,
      middlewares: ['render']
    },

    ssg: {},

    pwa: {
      workboxMode: 'GenerateSW'
    },

    cordova: {},

    capacitor: {
      hideSplashscreen: true
    },

    electron: {
      preloadScripts: ['electron-preload'],

      inspectPort: 5858,

      bundler: 'packager',

      packager: {},

      builder: {
        appId: 'vue-session-11'
      }
    },

    bex: {
      extraScripts: []
    }
  }
})
