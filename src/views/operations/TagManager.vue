<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>标签配置</strong>
        <el-button type="primary" @click="openDialog">新增标签</el-button>
      </div>
    </template>
    <el-table :data="rows" :loading="loading">
      <el-table-column prop="code" label="编码" width="160" />
      <el-table-column prop="name" label="名称" />
      <el-table-column prop="category" label="分类" width="160" />
      <el-table-column prop="enabled" label="启用" width="120">
        <template #default="{ row }">
          <el-tag :type="row.enabled ? 'success' : 'info'">{{ row.enabled ? '启用' : '停用' }}</el-tag>
        </template>
      </el-table-column>
    </el-table>
  </el-card>

  <el-dialog v-model="dialogVisible" title="标签" width="480px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="编码">
        <el-input v-model="form.code" />
      </el-form-item>
      <el-form-item label="名称">
        <el-input v-model="form.name" />
      </el-form-item>
      <el-form-item label="分类">
        <el-input v-model="form.category" />
      </el-form-item>
      <el-form-item label="描述">
        <el-input v-model="form.description" type="textarea" rows="2" />
      </el-form-item>
      <el-form-item label="启用">
        <el-switch v-model="form.enabled" />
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
import { listTags, saveTag } from '../../services/operations';

const rows = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const form = ref({});

const load = async () => {
  loading.value = true;
  try {
    rows.value = await listTags();
  } finally {
    loading.value = false;
  }
};

const openDialog = () => {
  form.value = {
    code: '',
    name: '',
    category: '',
    description: '',
    enabled: true
  };
  dialogVisible.value = true;
};

const submit = async () => {
  await saveTag(form.value);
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
