<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>提现审核</strong>
      </div>
    </template>
    <el-table :data="rows" :loading="loading">
      <el-table-column prop="userId" label="用户" width="200" />
      <el-table-column prop="amount" label="金额" width="120" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column prop="createdAt" label="申请时间" width="180" />
      <el-table-column label="操作" width="220">
        <template #default="{ row }">
          <el-button size="small" type="success" @click="decide(row, 'APPROVED')">通过</el-button>
          <el-button size="small" type="danger" @click="decide(row, 'REJECTED')">拒绝</el-button>
          <el-button size="small" type="primary" @click="decide(row, 'PAID')">已打款</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { ref } from 'vue';
import { fetchWithdrawals, decideWithdrawal } from '../../services/orders';

const rows = ref([]);
const loading = ref(false);

const load = async () => {
  loading.value = true;
  try {
    rows.value = await fetchWithdrawals();
  } finally {
    loading.value = false;
  }
};

const decide = async (row, status) => {
  await decideWithdrawal({ withdrawalId: row.id, status, remark: status === 'APPROVED' ? '审核通过' : '资金异常' });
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
