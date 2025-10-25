<template>
  <el-card shadow="never">
    <template #header>
      <div class="panel-header">
        <div>
          <strong>用户治理</strong>
          <p>实名认证、封禁、会员权益一站式管理</p>
        </div>
        <el-button type="primary" @click="loadData" :loading="loading">刷新</el-button>
      </div>
    </template>
    <el-table :data="users" style="width: 100%" :loading="loading">
      <el-table-column prop="nickname" label="昵称" />
      <el-table-column prop="phone" label="手机号" width="140" />
      <el-table-column prop="verificationStatus" label="实名状态" />
      <el-table-column prop="banStatus" label="风控" />
      <el-table-column prop="membershipLevel" label="会员" />
      <el-table-column prop="riskFlag" label="风险标记">
        <template #default="{ row }">
          <el-tag :type="row.riskFlag ? 'danger' : 'success'">{{ row.riskFlag ? '风险' : '正常' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="240">
        <template #default="{ row }">
          <el-button size="small" @click="openDrawer(row)">调整权益</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>

  <el-drawer v-model="drawerVisible" title="调整治理策略" size="40%">
    <el-form :model="form" label-width="120px">
      <el-form-item label="实名状态">
        <el-select v-model="form.verificationStatus">
          <el-option label="待审核" value="PENDING" />
          <el-option label="通过" value="APPROVED" />
          <el-option label="驳回" value="REJECTED" />
        </el-select>
      </el-form-item>
      <el-form-item label="封禁状态">
        <el-select v-model="form.banStatus">
          <el-option label="正常" value="ACTIVE" />
          <el-option label="限制" value="SUSPENDED" />
          <el-option label="封禁" value="BANNED" />
        </el-select>
      </el-form-item>
      <el-form-item label="会员等级">
        <el-select v-model="form.membershipLevel">
          <el-option label="无" value="NONE" />
          <el-option label="银卡" value="SILVER" />
          <el-option label="金卡" value="GOLD" />
          <el-option label="铂金" value="PLATINUM" />
        </el-select>
      </el-form-item>
      <el-form-item label="延长天数">
        <el-input-number v-model="form.membershipDurationDays" :min="0" :max="365" />
      </el-form-item>
      <el-form-item label="风险标记">
        <el-switch v-model="form.riskFlag" />
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.notes" type="textarea" rows="3" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="drawerVisible = false">取消</el-button>
      <el-button type="primary" @click="submit" :loading="saving">保存</el-button>
    </template>
  </el-drawer>
</template>

<script setup>
import { ref } from 'vue';
import { fetchUserGovernance, updateUserGovernance } from '../../services/users';

const users = ref([]);
const loading = ref(false);
const drawerVisible = ref(false);
const saving = ref(false);
const form = ref({});

const loadData = async () => {
  loading.value = true;
  try {
    users.value = await fetchUserGovernance();
  } finally {
    loading.value = false;
  }
};

const openDrawer = (row) => {
  form.value = { ...row };
  drawerVisible.value = true;
};

const submit = async () => {
  saving.value = true;
  try {
    await updateUserGovernance(form.value);
    drawerVisible.value = false;
    await loadData();
  } finally {
    saving.value = false;
  }
};

loadData();
</script>

<style scoped>
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.panel-header p {
  margin: 0;
  color: #94a3b8;
}
</style>
