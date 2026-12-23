import { createRouter, createWebHashHistory } from 'vue-router'
import clubRoutes from '@/modules/club/routes'
import squadRoutes from '@/modules/squad/routes'
import matchRoutes from '@/modules/match/routes'

// Hash history: GitHub Pages has no server-side rewrites.
export default createRouter({
  history: createWebHashHistory(),
  routes: [...clubRoutes, ...squadRoutes, ...matchRoutes, { path: '/:path(.*)*', redirect: '/' }],
})
