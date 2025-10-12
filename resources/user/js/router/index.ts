import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import HomeView from '@user/views/HomeView.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'User Dashboard',
    },
  },
];

const router = createRouter({
  history: createWebHistory('/'),
  routes,
});

// Navigation guard for page titles
router.beforeEach((to, _from, next) => {
  document.title = to.meta.title as string || 'User Dashboard';
  next();
});

export default router;
