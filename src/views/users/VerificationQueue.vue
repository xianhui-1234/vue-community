<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>实名认证审核</strong>
        <el-select v-model="status" placeholder="状态" @change="loadData">
          <el-option label="待审核" value="PENDING" />
          <el-option label="通过" value="APPROVED" />
          <el-option label="驳回" value="REJECTED" />
        </el-select>
      </div>
    </template>
    <el-table :data="requests" :loading="loading">
      <el-table-column prop="fullName" label="姓名" />
      <el-table-column prop="idNumber" label="证件号" />
      <el-table-column prop="status" label="状态" />
      <el-table-column prop="submittedAt" label="提交时间" width="180" />
      <el-table-column label="操作" width="220">
        <template #default="{ row }">
          <el-button size="small" type="success" @click="decide(row, 'APPROVED')">通过</el-button>
          <el-button size="small" type="danger" @click="decide(row, 'REJECTED')">驳回</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { ref } from 'vue';
import { fetchVerificationQueue, decideVerification } from '../../services/users';

const requests = ref([]);
const loading = ref(false);
const status = ref('PENDING');

const loadData = async () => {
  loading.value = true;
  try {
    requests.value = await fetchVerificationQueue(status.value);
  } finally {
    loading.value = false;
  }
};

const decide = async (row, decision) => {
  await decideVerification({ requestId: row.id, status: decision, remark: decision === 'APPROVED' ? '资料齐全' : '信息不完整' });
  await loadData();
};

loadData();
</script>

<style scoped>
.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
