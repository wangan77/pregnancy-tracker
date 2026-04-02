import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/home' },
    { path: '/home', component: () => import('./pages/home/index.vue') },
    { path: '/dietary', component: () => import('./pages/dietary/index.vue') },
    { path: '/blood-sugar', component: () => import('./pages/blood-sugar/index.vue') },
    { path: '/statistics', component: () => import('./pages/statistics/index.vue') }
  ]
})

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)
app.mount('#app')
