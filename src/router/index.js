import { createRouter, createWebHashHistory } from 'vue-router'
import careerRoutes from '@/modules/career/routes'
import clubRoutes from '@/modules/club/routes'
import squadRoutes from '@/modules/squad/routes'
import matchRoutes from '@/modules/match/routes'
import transferRoutes from '@/modules/transfer/routes'
import { useCareer } from '@/modules/career/composables/useCareer'

// Hash history: o GitHub Pages não reescreve URLs no servidor.
const router = createRouter({
  history: createWebHashHistory(),
  routes: [...careerRoutes, ...clubRoutes, ...squadRoutes, ...matchRoutes, ...transferRoutes, { path: '/:path(.*)*', redirect: '/' }],
})

router.beforeEach((to) => {
  if (to.name !== 'new-career' && !useCareer().career.value) return { name: 'new-career' }
})

export default router
