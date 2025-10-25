<template>
  <div class="layout">
    <aside class="sider">
      <div class="logo">运营控制台</div>
      <el-menu :default-active="activeMenu" class="menu" router background-color="#0f172a" text-color="#cbd5f5" active-text-color="#38bdf8">
        <el-menu-item index="/dashboard">概览</el-menu-item>
        <el-sub-menu index="user">
          <template #title>用户与认证</template>
          <el-menu-item index="/users">用户治理</el-menu-item>
          <el-menu-item index="/verification">实名审核</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="tasks">
          <template #title>任务/订单</template>
          <el-menu-item index="/jobs">任务池</el-menu-item>
          <el-menu-item index="/orders">订单监管</el-menu-item>
          <el-menu-item index="/disputes">仲裁中心</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="content">
          <template #title>内容风控</template>
          <el-menu-item index="/content/moderation">审核队列</el-menu-item>
          <el-menu-item index="/content/reports">举报处理</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="finance">
          <template #title>资金&对账</template>
          <el-menu-item index="/finance">财务概览</el-menu-item>
          <el-menu-item index="/finance/withdrawals">提现审核</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="ops">
          <template #title>运营配置</template>
          <el-menu-item index="/operations/banners">Banner位</el-menu-item>
          <el-menu-item index="/operations/recommendations">推荐位</el-menu-item>
          <el-menu-item index="/operations/tags">标签</el-menu-item>
          <el-menu-item index="/operations/announcements">公告</el-menu-item>
        </el-sub-menu>
      </el-menu>
    </aside>
    <section class="content">
      <header class="top-bar">
        <div class="breadcrumbs">
          <el-icon><Menu /></el-icon>
          <span>{{ pageTitle }}</span>
        </div>
        <div class="actions">
          <el-tag type="info" round>{{ profile?.role }}</el-tag>
          <span class="name">{{ profile?.displayName }}</span>
          <el-button size="small" @click="handleLogout">退出</el-button>
        </div>
      </header>
      <main class="main-area">
        <router-view />
      </main>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Menu } from '@element-plus/icons-vue';
import { useAuthStore } from '../store/auth';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const profile = computed(() => authStore.profile);
const activeMenu = computed(() => route.path);
const pageTitle = computed(() => route.meta?.title || 'Dashboard');

const handleLogout = async () => {
  await authStore.signOut();
  router.push('/login');
};
</script>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.sider {
  width: 240px;
  background: #0f172a;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.logo {
  padding: 24px 16px;
  font-weight: 700;
  font-size: 18px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.menu {
  border-right: none;
  flex: 1;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
}

.breadcrumbs {
  display: flex;
  gap: 8px;
  align-items: center;
  font-weight: 600;
}

.actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.name {
  color: #4b5563;
}

.main-area {
  padding: 24px;
  background: var(--bg-soft);
  flex: 1;
  overflow-y: auto;
}
</style>
