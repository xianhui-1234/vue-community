<template>
  <div class="login-wrapper">
    <div class="panel">
      <h1>社区任务后台</h1>
      <p class="subtitle">登录运营平台，实时掌控用户、任务与资金</p>
      <el-form :model="form" :rules="rules" ref="formRef" label-position="top">
        <el-form-item label="账号" prop="username">
          <el-input v-model="form.username" placeholder="superadmin" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" placeholder="••••••" show-password />
        </el-form-item>
        <el-button type="primary" class="login-btn" :loading="loading" @click="handleSubmit">
          登录控制台
        </el-button>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../store/auth';

const router = useRouter();
const authStore = useAuthStore();
const loading = ref(false);
const formRef = ref();

const form = reactive({
  username: 'superadmin',
  password: 'admin123'
});

const rules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
};

const handleSubmit = () => {
  formRef.value.validate(async (valid) => {
    if (!valid) return;
    loading.value = true;
    try {
      await authStore.signIn(form);
      router.push('/dashboard');
    } finally {
      loading.value = false;
    }
  });
};
</script>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at top, #0ea5e9, #0f172a);
}

.panel {
  width: 360px;
  background: #fff;
  padding: 32px;
  border-radius: 18px;
  box-shadow: 0 25px 70px rgba(15, 23, 42, 0.25);
}

.subtitle {
  color: #6b7280;
  margin-bottom: 24px;
}

.login-btn {
  width: 100%;
  margin-top: 8px;
}
</style>
