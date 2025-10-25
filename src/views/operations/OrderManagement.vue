<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <strong>订单监管</strong>
        <el-select v-model="status" placeholder="状态" clearable @change="load">
          <el-option v-for="item in statuses" :key="item" :label="item" :value="item" />
        </el-select>
      </div>
    </template>
    <el-table :data="orders" :loading="loading">
      <el-table-column prop="id" label="订单ID" width="220" />
      <el-table-column prop="jobId" label="任务ID" width="220" />
      <el-table-column prop="amount" label="金额" width="120" />
      <el-table-column prop="status" label="状态" width="120" />
      <el-table-column label="操作" width="220">
        <template #default="{ row }">
          <el-select v-model="row._pendingStatus" placeholder="更新状态" @change="(val) => update(row, val)">
            <el-option v-for="item in statuses" :key="item" :label="item" :value="item" />
          </el-select>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { ref } from 'vue';
import { fetchOrders, updateOrderStatus } from '../../services/orders';

const orders = ref([]);
const loading = ref(false);
const statuses = ['PENDING', 'ESCROWED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];
const status = ref('');

const load = async () => {
  loading.value = true;
  try {
    orders.value = await fetchOrders(status.value || undefined);
  } finally {
    loading.value = false;
  }
};

const update = async (row, s) => {
  await updateOrderStatus(row.id, s);
  row.status = s;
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
