import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../components/layouts/Layout.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/page1',
    children: [
      {
        path: 'page1',
        component: () => import('../components/layouts/RouteView.vue'),
        meta: { keepAlive: true },
        children: [
          {
            path: '',
            component: () => import('../views/Page1.vue'),
            meta: { keepAlive: true },
          }
        ]
      },
      {
        path: 'page2',
        component: () => import('../components/layouts/RouteView.vue'),
        meta: { keepAlive: true },
        children: [
          {
            path: '',
            component: () => import('../views/Page2.vue'),
            meta: { keepAlive: true },
          },
          {
            path: 'page3',
            component: () => import('../components/layouts/RouteView.vue'),
            meta: { keepAlive: true },
            children: [
              {
                path: '',
                component: () => import('../views/Page3.vue'),
                meta: { keepAlive: true },
              }
            ]
          }
        ]
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
