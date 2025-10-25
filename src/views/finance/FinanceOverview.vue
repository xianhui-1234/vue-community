<template>
  <div class="page">
    <el-card shadow="never">
      <template #header>
        <div class="panel-header">
          <strong>资金流水</strong>
          <el-select v-model="status" placeholder="全部" clearable @change="load">
            <el-option v-for="item in statuses" :key="item" :label="item" :value="item" />
          </el-select>
        </div>
      </template>
      <el-table :data="transactions" :loading="loading">
        <el-table-column prop="userId" label="用户" width="200" />
        <el-table-column prop="type" label="类型" width="160" />
        <el-table-column prop="amount" label="金额" width="120" />
        <el-table-column prop="status" label="状态" width="120" />
        <el-table-column prop="createdAt" label="创建时间" width="180" />
      </el-table>
    </el-card>

    <el-card shadow="never">
      <template #header>
        <strong>时间区间统计</strong>
      </template>
      <div class="filters">
        <el-select v-model="type" placeholder="流水类型">
          <el-option v-for="item in types" :label="item" :value="item" :key="item" />
        </el-select>
        <el-date-picker v-model="range" type="daterange" format="YYYY-MM-DD" value-format="YYYY-MM-DD" />
        <el-button type="primary" @click="calculate">计算合计</el-button>
      </div>
      <el-result icon="success" v-if="total" title="合计" :sub-title="`总金额：￥${total}`" />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { fetchTransactions, fetchFinanceSummary } from '../../services/finance';

const statuses = ['PENDING', 'PROCESSING', 'SUCCESS', 'FAILED'];
const types = ['RECHARGE', 'ESCROW', 'RELEASE', 'WITHDRAWAL', 'COMMISSION', 'REFUND'];
const status = ref('');
const transactions = ref([]);
const loading = ref(false);
const type = ref('ESCROW');
const range = ref([
  new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10),
  new Date().toISOString().slice(0, 10)
]);
const total = ref('');

const load = async () => {
  loading.value = true;
  try {
    transactions.value = await fetchTransactions(status.value || undefined);
  } finally {
    loading.value = false;
  }
};

const calculate = async () => {
  const [startDate, endDate] = range.value;
  if (!startDate || !endDate) return;
  const data = await fetchFinanceSummary(type.value, startDate, endDate);
  total.value = data.total;
};

load();
</script>

<style scoped>
.page {
  display: grid;
  gap: 20px;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.filters {
  display: flex;
  gap: 12px;
  align-items: center;
}
</style>
