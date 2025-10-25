import { createRouter, createWebHashHistory } from 'vue-router';
import LoginPage from '../views/LoginPage.vue';
import AdminLayout from '../layouts/AdminLayout.vue';

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage
  },
  {
    path: '/',
    component: AdminLayout,
    children: [
      { path: 'dashboard', component: () => import('../views/dashboard/DashboardHome.vue') },
      { path: 'users', component: () => import('../views/users/UserGovernance.vue') },
      { path: 'verification', component: () => import('../views/users/VerificationQueue.vue') },
      { path: 'jobs', component: () => import('../views/operations/JobManagement.vue') },
      { path: 'orders', component: () => import('../views/operations/OrderManagement.vue') },
      { path: 'disputes', component: () => import('../views/risk/DisputeCenter.vue') },
      { path: 'content/moderation', component: () => import('../views/content/ContentModeration.vue') },
      { path: 'content/reports', component: () => import('../views/content/ReportCenter.vue') },
      { path: 'finance', component: () => import('../views/finance/FinanceOverview.vue') },
      { path: 'finance/withdrawals', component: () => import('../views/finance/WithdrawalReview.vue') },
      { path: 'operations/banners', component: () => import('../views/operations/BannerManager.vue') },
      { path: 'operations/recommendations', component: () => import('../views/operations/RecommendationManager.vue') },
      { path: 'operations/tags', component: () => import('../views/operations/TagManager.vue') },
      { path: 'operations/announcements', component: () => import('../views/operations/AnnouncementManager.vue') },
      { path: 'operations/templates', component: () => import('../views/operations/MessageTemplateManager.vue') }
    ]
  }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;
