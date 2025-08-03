export const Ziggy = {
  url: 'http://127.0.0.1:8000',
  port: null,
  defaults: {},
  routes: {
    home: {
      uri: '/',
      methods: ['GET'],
    },
    login: {
      uri: 'login',
      methods: ['GET', 'HEAD'],
    },
    // ...semua route dari Laravel kamu
  },
};
