<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>推荐位配置</strong>
        <el-button type="primary" @click="openDialog">新增内容</el-button>
      </div>
    </template>
    <el-table :data="rows" :loading="loading">
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="placement" label="位置" width="160" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column prop="sortOrder" label="排序" width="100" />
    </el-table>
  </el-card>

  <el-dialog v-model="dialogVisible" title="推荐位" width="520px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="标题">
        <el-input v-model="form.title" />
      </el-form-item>
      <el-form-item label="位置">
        <el-select v-model="form.placement">
          <el-option v-for="item in placements" :key="item" :label="item" :value="item" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="form.status">
          <el-option label="发布" value="PUBLISHED" />
          <el-option label="草稿" value="DRAFT" />
        </el-select>
      </el-form-item>
      <el-form-item label="资源ID">
        <el-input v-model="form.referenceId" placeholder="关联任务/帖子 ID" />
      </el-form-item>
      <el-form-item label="链接">
        <el-input v-model="form.jumpUrl" placeholder="https://" />
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="form.sortOrder" :min="0" :max="99" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submit">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from 'vue';
import { listRecommendations, saveRecommendation } from '../../services/operations';

const rows = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const form = ref({});
const placements = ['HOME_TOP', 'HOME_SECONDARY', 'TASK_LIST', 'CONTENT_FEED', 'DISCOVERY'];

const load = async () => {
  loading.value = true;
  try {
    rows.value = await listRecommendations();
  } finally {
    loading.value = false;
  }
};

const openDialog = () => {
  form.value = {
    title: '',
    placement: 'HOME_TOP',
    status: 'PUBLISHED',
    sortOrder: rows.value.length + 1
  };
  dialogVisible.value = true;
};

const submit = async () => {
  await saveRecommendation(form.value);
  dialogVisible.value = false;
  await load();
};

load();
</script>

<style scoped>
.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
