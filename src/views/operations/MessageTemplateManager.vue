<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>消息模板</strong>
        <el-button type="primary" @click="openDialog">新增模板</el-button>
      </div>
    </template>
    <el-table :data="rows" :loading="loading">
      <el-table-column prop="code" label="编码" width="160" />
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="enabled" label="状态" width="120">
        <template #default="{ row }">
          <el-tag :type="row.enabled ? 'success' : 'info'">{{ row.enabled ? '启用' : '停用' }}</el-tag>
        </template>
      </el-table-column>
    </el-table>
  </el-card>

  <el-dialog v-model="dialogVisible" title="消息模板" width="520px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="编码">
        <el-input v-model="form.code" />
      </el-form-item>
      <el-form-item label="标题">
        <el-input v-model="form.title" />
      </el-form-item>
      <el-form-item label="内容">
        <el-input type="textarea" rows="4" v-model="form.content" />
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
import { listTemplates, saveTemplate } from '../../services/operations';

const rows = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const form = ref({ code: '', title: '', content: '', enabled: true });

const load = async () => {
  loading.value = true;
  try {
    rows.value = await listTemplates();
  } finally {
    loading.value = false;
  }
};

const openDialog = () => {
  form.value = { code: '', title: '', content: '', enabled: true };
  dialogVisible.value = true;
};

const submit = async () => {
  await saveTemplate(form.value);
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
