import { createRouter, createWebHistory } from 'vue-router'
import { loginService } from '../services/login.services'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginView.vue'),
      meta: { requiresGuest: true },
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/views/DashboardView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/login',
    },
  ],
})

router.beforeEach((to) => {
  const autenticado = loginService.isAuthenticated()

  if (to.meta.requiresAuth && !autenticado) {
    return { name: 'Login' }
  }

  if (to.meta.requiresGuest && autenticado) {
    return { name: 'Dashboard' }
  }
})

export default router