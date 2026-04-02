export const routes = [
  { path: '/', redirect: '/home' },
  { path: '/home', name: 'Home', component: () => import('@/pages/home/index.vue') },
  { path: '/dietary', name: 'Dietary', component: () => import('@/pages/dietary/index.vue') },
  { path: '/blood-sugar', name: 'BloodSugar', component: () => import('@/pages/blood-sugar/index.vue') },
  { path: '/statistics', name: 'Statistics', component: () => import('@/pages/statistics/index.vue') }
] as const
