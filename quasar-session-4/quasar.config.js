import { defineConfig } from '#q-app'

export default defineConfig(() => {
  return {

    boot: [],

    css: ['app.scss'],

    extras: [

      'roboto-font',
      'material-icons'
    ],

    build: {
      target: {
      },

      vueRouterMode: 'hash'

    },

    devServer: {
      open: true
    },

    framework: {
      config: {},

      plugins: []
    },

    animations: [],

    ssr: {

      prodPort: 3000,
      middlewares: [
        'render'
      ]

    },

    ssg: {

    },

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

      packager: {

      },

      builder: {

        appId: 'quasar-session-4'
      }
    },

    bex: {

      extraScripts: []
    }
  }
})
