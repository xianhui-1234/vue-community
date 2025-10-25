<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>公告配置</strong>
        <el-button type="primary" @click="openDialog">新建公告</el-button>
      </div>
    </template>
    <el-table :data="rows" :loading="loading">
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column prop="publishAt" label="发布日期" width="180" />
      <el-table-column prop="expireAt" label="失效时间" width="180" />
    </el-table>
  </el-card>

  <el-dialog v-model="dialogVisible" title="系统公告" width="520px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="标题">
        <el-input v-model="form.title" />
      </el-form-item>
      <el-form-item label="内容">
        <el-input type="textarea" rows="4" v-model="form.content" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="form.status">
          <el-option label="发布" value="PUBLISHED" />
          <el-option label="草稿" value="DRAFT" />
        </el-select>
      </el-form-item>
      <el-form-item label="发布日">
        <el-date-picker v-model="form.publishAt" type="date" value-format="YYYY-MM-DD" />
      </el-form-item>
      <el-form-item label="失效日">
        <el-date-picker v-model="form.expireAt" type="date" value-format="YYYY-MM-DD" />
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
import { listAnnouncements, saveAnnouncement } from '../../services/operations';

const rows = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const form = ref({});

const load = async () => {
  loading.value = true;
  try {
    rows.value = await listAnnouncements();
  } finally {
    loading.value = false;
  }
};

const openDialog = () => {
  form.value = {
    title: '',
    content: '',
    status: 'PUBLISHED'
  };
  dialogVisible.value = true;
};

const submit = async () => {
  await saveAnnouncement(form.value);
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
