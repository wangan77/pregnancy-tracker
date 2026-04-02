import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/home' },
    { path: '/home', name: 'Home', component: () => import('@/pages/home/index.vue') },
    { path: '/dietary', name: 'Dietary', component: () => import('@/pages/dietary/index.vue') },
    { path: '/blood-sugar', name: 'BloodSugar', component: () => import('@/pages/blood-sugar/index.vue') },
    { path: '/statistics', name: 'Statistics', component: () => import('@/pages/statistics/index.vue') },
    { path: '/food-catalog', name: 'FoodCatalog', component: () => import('@/pages/food-catalog/index.vue') },
    { path: '/settings', name: 'Settings', component: () => import('@/pages/settings/index.vue') }
  ]
})

export default router
