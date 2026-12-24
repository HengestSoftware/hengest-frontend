export default [
  {
    path: '/login',
    name: 'login',
    component: () => import('./views/LoginView.vue'),
    meta: {
      title: 'Iniciar sesión | HENGEST',
      guestOnly: true,
    },
  },
  {
    path: '/crear-cuenta',
    name: 'crear-cuenta',
    component: () => import('./views/RegisterView.vue'),
    meta: {
      title: 'Registrar Granja | HENGEST',
    },
  },
]

