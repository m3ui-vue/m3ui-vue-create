import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    // Loaded when first visited
    { path: '/about', component: () => import('./views/AboutView.vue') },
  ],
})
