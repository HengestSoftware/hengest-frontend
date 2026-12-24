import { createRouter, createWebHistory } from 'vue-router'
import landingRoutes from '@/modules/landing/routes'
import authRoutes from '@/modules/auth/routes'
import { useAuthStore } from '@/stores/auth'

const appRoutes = [
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/modules/dashboard/views/DashboardView.vue'),
    meta: {
      title: 'Panel de Control | HENGEST',
      requiresAuth: true,
      layout: 'app',
    },
  },
  {
    path: '/registro',
    name: 'registro-diario',
    component: () => import('@/modules/registros/views/RegistroRapidoView.vue'),
    meta: {
      title: 'Registro Diario | HENGEST',
      requiresAuth: true,
      layout: 'app',
    },
  },
  {
    path: '/registros',
    name: 'registros-historial',
    component: () => import('@/modules/registros/views/HistorialRegistrosView.vue'),
    meta: {
      title: 'Historial de Registros | HENGEST',
      requiresAuth: true,
      layout: 'app',
    },
  },
  {
    path: '/galpones',
    name: 'galpones',
    component: () => import('@/modules/galpones/views/GalponesView.vue'),
    meta: {
      title: 'Galpones | HENGEST',
      requiresAuth: true,
      layout: 'app',
    },
  },
  {
    path: '/lotes',
    name: 'lotes',
    component: () => import('@/modules/lotes/views/LotesView.vue'),
    meta: {
      title: 'Lotes de Aves | HENGEST',
      requiresAuth: true,
      layout: 'app',
    },
  },
  {
    path: '/lotes/:id',
    name: 'lote-detalle',
    component: () => import('@/modules/lotes/views/LoteDetalleView.vue'),
    meta: {
      title: 'Detalle de Lote | HENGEST',
      requiresAuth: true,
      layout: 'app',
    },
  },
  {
    path: '/alertas',
    name: 'alertas',
    component: () => import('@/modules/alertas/views/AlertasView.vue'),
    meta: {
      title: 'Alertas | HENGEST',
      requiresAuth: true,
      layout: 'app',
    },
  },
  {
    path: '/reportes',
    name: 'reportes',
    component: () => import('@/modules/reportes/views/ReportesView.vue'),
    meta: {
      title: 'Reportes | HENGEST',
      requiresAuth: true,
      layout: 'app',
      roles: ['ADMIN'],
    },
  },
  {
    path: '/usuarios',
    name: 'usuarios',
    component: () => import('@/modules/usuarios/views/UsuariosView.vue'),
    meta: {
      title: 'Usuarios | HENGEST',
      requiresAuth: true,
      layout: 'app',
      roles: ['ADMIN'],
    },
  },
  {
    path: '/granja',
    name: 'granja-config',
    component: () => import('@/modules/granja/views/GranjaConfigView.vue'),
    meta: {
      title: 'Configuración de Granja | HENGEST',
      requiresAuth: true,
      layout: 'app',
      roles: ['ADMIN'],
    },
  },
  {
    path: '/suscripcion',
    name: 'suscripcion',
    component: () => import('@/modules/suscripcion/views/SuscripcionView.vue'),
    meta: {
      title: 'Suscripción | HENGEST',
      requiresAuth: true,
      layout: 'app',
      roles: ['ADMIN'],
    },
  },
  {
    path: '/suscripcion/resultado',
    name: 'suscripcion-resultado',
    component: () => import('@/modules/suscripcion/views/ResultadoPagoView.vue'),
    meta: {
      title: 'Resultado de Pago | HENGEST',
      requiresAuth: true,
      layout: 'app',
      roles: ['ADMIN'],
    },
  },
  {
    path: '/perfil',
    name: 'perfil',
    component: () => import('@/modules/perfil/views/PerfilView.vue'),
    meta: {
      title: 'Mi Perfil | HENGEST',
      requiresAuth: true,
      layout: 'app',
    },
  },
]

const routes = [
  ...landingRoutes,
  ...authRoutes,
  ...appRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/modules/errors/views/NotFoundView.vue'),
    meta: {
      title: 'Página no encontrada | HENGEST',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
        top: 80, // margen para la barra fija superior
      }
    }
    return { top: 0, behavior: 'smooth' }
  },
})

// Guarda global de autenticación y roles (incluye soporte QR /registro?galpon=<id>)
router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta?.requiresAuth && !authStore.isAuthenticated) {
    return {
      name: 'login',
      query: { redirect: to.fullPath },
    }
  }

  if (to.meta?.guestOnly && authStore.isAuthenticated) {
    const redirect = typeof to.query.redirect === 'string' && to.query.redirect.startsWith('/') && !to.query.redirect.startsWith('//')
      ? to.query.redirect
      : '/dashboard'
    return redirect
  }

  if (to.meta?.roles && !to.meta.roles.includes(authStore.user?.rol)) {
    return { name: 'dashboard' }
  }

  return true
})

// Actualización dinámica del título de la pestaña
router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
