<template>
  <div class="page">
    <el-row :gutter="16">
      <el-col :span="6" v-for="card in statCards" :key="card.key">
        <div class="stat-card">
          <span class="label">{{ card.label }}</span>
          <strong>{{ metrics[card.key] ?? '--' }}</strong>
        </div>
      </el-col>
    </el-row>

    <el-card class="panel" shadow="hover">
      <template #header>
        <div class="panel-header">
          <span>运营区间汇总</span>
          <div class="filters">
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              unlink-panels
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
              @change="loadSummary"
            />
          </div>
        </div>
      </template>
      <el-table :data="summaryRows" border>
        <el-table-column prop="metric" label="指标" />
        <el-table-column prop="value" label="值" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import http from '../../services/http';

const metrics = ref({});
const dateRange = ref([
  new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10),
  new Date().toISOString().slice(0, 10)
]);

const statCards = [
  { key: 'totalUsers', label: '用户总数' },
  { key: 'totalJobs', label: '任务总量' },
  { key: 'totalOrders', label: '订单数' },
  { key: 'escrowAmount', label: '托管金额' }
];

const summaryRows = ref([]);

const loadSummary = async () => {
  const [startDate, endDate] = dateRange.value;
  if (!startDate || !endDate) return;
  const data = await http.get('/dashboard/summary', { params: { startDate, endDate } });
  metrics.value = data;
  summaryRows.value = [
    { metric: '时间区间', value: `${data.startDate} ~ ${data.endDate}` },
    { metric: '新增用户', value: data.newUsers },
    { metric: '托管金额', value: data.escrowAmount },
    { metric: '已释放金额', value: data.releasedAmount },
    { metric: '投诉率(估)', value: `${(((data.complaints ?? 0) / (data.totalOrders || 1)) * 100).toFixed(1)}%` }
  ];
};

loadSummary();
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.stat-card {
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-card .label {
  color: #94a3b8;
}

.stat-card strong {
  font-size: 32px;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
