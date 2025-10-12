import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import DashboardView from '@admin/views/DashboardView.vue';

const routes: RouteRecordRaw[] = [
  {
    path: '/admin',
    name: 'dashboard',
    component: DashboardView,
    meta: {
      title: 'Admin Dashboard',
    },
  },
];

const router = createRouter({
  history: createWebHistory('/'),
  routes,
});

// Navigation guard for page titles
router.beforeEach((to, _from, next) => {
  document.title = to.meta.title as string || 'Admin Dashboard';
  next();
});

export default router;
