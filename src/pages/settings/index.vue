<template>
  <div class="settings-page">
    <AppHeader title="设置" />
    <h1 class="page-title">设置</h1>

    <div class="settings-card">
      <div class="card-title">孕期信息</div>
      <div class="setting-item">
        <span class="setting-label">末次月经</span>
        <span class="setting-value">{{ pregnancyInfo.lastPeriodStr }}</span>
        <span class="setting-arrow">›</span>
      </div>
      <div class="setting-item">
        <span class="setting-label">当前体重</span>
        <input
          type="number"
          v-model.number="weightInput"
          class="setting-input"
          placeholder="请输入"
        />
        <span class="setting-unit">kg</span>
      </div>
    </div>

    <div class="settings-card">
      <div class="card-title">数据管理</div>
      <div class="setting-item" @click="exportData">
        <span class="setting-label">导出数据</span>
        <span class="setting-arrow">›</span>
      </div>
      <div class="setting-item" @click="clearData">
        <span class="setting-label">清除所有数据</span>
        <span class="setting-arrow">›</span>
      </div>
    </div>

    <div class="settings-card">
      <div class="card-title">关于</div>
      <div class="setting-item" @click="showAbout = true">
        <span class="setting-label">版本信息</span>
        <span class="setting-value">v1.0.0</span>
        <span class="setting-arrow">›</span>
      </div>
      <div class="setting-item">
        <span class="setting-label">适用平台</span>
        <span class="setting-value">微信小程序 + Web</span>
        <span class="setting-arrow">›</span>
      </div>
    </div>

    <div class="footer">
      <span>孕期饮食记录助手</span>
      <span class="heart">❤️</span>
    </div>
  </div>

  <div v-if="showAbout" class="about-modal-overlay" @click="showAbout = false">
    <div class="about-modal" @click.stop>
      <div class="about-header">
        <span @click="showAbout = false">关闭</span>
      </div>
      <div class="about-content">
        <h2 class="about-title">孕期饮食记录助手</h2>
        <p class="about-version">版本 v1.0.0</p>
        <p class="about-desc">帮助准妈妈记录饮食、监测血糖，科学管理孕期健康。</p>
        <div class="about-features">
          <p>✓ 饮食记录</p>
          <p>✓ 血糖监测</p>
          <p>✓ 营养分析</p>
          <p>✓ 健康提醒</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useStore } from '@/stores'
import AppHeader from '@/components/AppHeader.vue'

const store = useStore()

const weightInput = ref(0)
const showDatePicker = ref(false)
const showAbout = ref(false)
const lastPeriod = ref('')

const pregnancyInfo = computed(() => store.pregnancyInfo)
const lastPeriodStr = computed(() => {
  if (!pregnancyInfo.value.lastPeriod) return '未设置'
  return pregnancyInfo.value.lastPeriod.toLocaleDateString('zh-CN')
})

function changeDate(e: any) {
  lastPeriod.value = e.detail.value
}

function saveDate() {
  if (lastPeriod.value) {
    store.updatePregnancyInfo({
      lastPeriod: new Date(lastPeriod.value)
    })
    showDatePopup.value?.close()
  }
}

function exportData() {
  const data = {
    exportTime: new Date().toISOString(),
    ...store,
    bloodSugarRecords: store.bloodSugarRecords,
    mealRecords: store.mealRecords,
    pregnancyInfo: store.pregnancyInfo
  }

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json'
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `food-sugar-tracking-${Date.now()}.json`
  a.click()
  URL.revokeObjectURL(url)
}

function clearData() {
  if (confirm('确定要清除所有数据吗？此操作不可恢复。')) {
    store.bloodSugarRecords = []
    store.mealRecords = []
    store.pregnancyInfo = {
      startDate: '',
      currentWeek: 0,
      estimatedDueDate: '',
      currentWeight: 0,
      plannedWeightGain: 12,
      lastPeriod: new Date()
    }
    alert('数据已清除')
  }
}

onMounted(() => {
  store.init()
  weightInput.value = store.pregnancyInfo.currentWeight
})
</script>

<style scoped>
.settings-page {
  min-height: 100vh;
  padding: 32px;
  background: #f5f5f5;
}

.page-title {
  font-size: 32px;
  font-weight: 600;
  color: #333;
  margin-bottom: 32px;
  text-align: center;
}

.settings-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.card-title {
  padding: 20px;
  font-size: 16px;
  font-weight: 600;
  color: #666;
  background: #f9f9f9;
}

.setting-item {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f5f5f5;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item:active {
  background: #fafafa;
}

.setting-label {
  flex: 1;
  font-size: 16px;
  color: #333;
}

.setting-value {
  flex: 1;
  text-align: right;
  font-size: 16px;
  color: #999;
  margin-right: 16px;
}

.setting-input {
  width: 64px;
  height: 40px;
  border: 2px solid #ddd;
  border-radius: 6px;
  padding: 0 8px;
  font-size: 16px;
  text-align: center;
}

.setting-unit {
  margin-right: 16px;
  font-size: 16px;
  color: #666;
}

.setting-arrow {
  font-size: 20px;
  color: #ccc;
}

.footer {
  text-align: center;
  padding: 48px 0;
  color: #999;
  font-size: 12px;
}

.footer .heart {
  margin-left: 4px;
}

.about-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.about-modal {
  background: #fff;
  border-radius: 16px;
  padding: 32px;
  width: 90%;
  max-width: 400px;
  max-height: 80vh;
  overflow-y: auto;
}

.about-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #f5f5f5;
}

.about-header span:first-child {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  cursor: pointer;
  padding: 4px 8px;
}

.about-content {
  text-align: center;
}

.about-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
}

.about-version {
  font-size: 14px;
  color: #999;
  margin-bottom: 16px;
}

.about-desc {
  font-size: 14px;
  color: #666;
  margin-bottom: 24px;
}

.about-features p {
  font-size: 12px;
  color: #666;
  margin: 4px 0;
}
</style>