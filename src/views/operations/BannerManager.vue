<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>Banner 位配置</strong>
        <div class="actions">
          <el-select v-model="filterStatus" placeholder="状态" clearable @change="load">
            <el-option label="发布" value="PUBLISHED" />
            <el-option label="草稿" value="DRAFT" />
          </el-select>
          <el-button type="primary" @click="openDialog">新建 Banner</el-button>
        </div>
      </div>
    </template>
    <el-table :data="rows" :loading="loading">
      <el-table-column prop="title" label="名称" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column prop="sortOrder" label="排序" width="100" />
      <el-table-column label="跳转链接">
        <template #default="{ row }">{{ row.linkUrl }}</template>
      </el-table-column>
    </el-table>
  </el-card>

  <el-dialog v-model="dialogVisible" title="配置 Banner" width="500px">
    <el-form :model="form" label-width="120px">
      <el-form-item label="标题">
        <el-input v-model="form.title" />
      </el-form-item>
      <el-form-item label="图片地址">
        <el-input v-model="form.imageUrl" placeholder="https://" />
      </el-form-item>
      <el-form-item label="跳转链接">
        <el-input v-model="form.linkUrl" />
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="form.status">
          <el-option label="发布" value="PUBLISHED" />
          <el-option label="草稿" value="DRAFT" />
        </el-select>
      </el-form-item>
      <el-form-item label="排序">
        <el-input-number v-model="form.sortOrder" :min="0" :max="99" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submit" :loading="saving">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from 'vue';
import { listBanners, saveBanner } from '../../services/operations';

const rows = ref([]);
const loading = ref(false);
const dialogVisible = ref(false);
const saving = ref(false);
const filterStatus = ref('PUBLISHED');
const form = ref({
  title: '',
  imageUrl: '',
  linkUrl: '',
  status: 'PUBLISHED',
  sortOrder: 0
});

const load = async () => {
  loading.value = true;
  try {
    rows.value = await listBanners(filterStatus.value || undefined);
  } finally {
    loading.value = false;
  }
};

const openDialog = () => {
  form.value = {
    title: '',
    imageUrl: '',
    linkUrl: '',
    status: 'PUBLISHED',
    sortOrder: rows.value.length + 1
  };
  dialogVisible.value = true;
};

const submit = async () => {
  saving.value = true;
  try {
    await saveBanner(form.value);
    dialogVisible.value = false;
    await load();
  } finally {
    saving.value = false;
  }
};

load();
</script>

<style scoped>
.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.actions {
  display: flex;
  gap: 12px;
  align-items: center;
}
</style>
