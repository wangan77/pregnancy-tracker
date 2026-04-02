<template>
  <div class="blood-page">
    <AppHeader title="血糖记录" />
    <h1 class="page-title">血糖记录</h1>

    <div class="type-tabs">
      <div
        v-for="type in ['fasting', 'postmeal']"
        :key="type"
        class="tab-item"
        :class="{ active: currentType === type }"
        @click="currentType = type"
      >
        <span>{{ type === 'fasting' ? '空腹' : '餐后' }}</span>
      </div>
      <div
        v-for="type in ['breakfast', 'lunch', 'dinner', 'snack']"
        :key="type"
        class="tab-item type-sub"
        :class="{ active: currentMeal === type }"
        @click="currentMeal = type"
      >
        <span>{{ getTypeLabel(type) }}</span>
      </div>
    </div>

    <div class="reading-section">
      <div class="reading-value" :class="{ good: isGood }">{{ displayValue }}</div>
      <div class="reading-unit">
        {{ currentType === 'fasting' ? '空腹血糖 (正常: 3.9-5.6 mmol/L)' : '餐后2h血糖 (正常: < 7.8 mmol/L)' }}
      </div>
    </div>

    <div class="input-section">
      <div class="input-group">
        <label>数值</label>
        <div class="input-wrapper">
          <input
            type="number"
            v-model.number="inputValue"
            class="value-input"
            placeholder="输入数值"
          />
          <select v-model="currentUnit" class="unit-select">
            <option value="mmol/L">mmol/L</option>
            <option value="mg/dL">mg/dL</option>
          </select>
        </div>
      </div>

      <div class="input-group">
        <label>时间</label>
        <div class="time-picker">
          <input
            type="time"
            v-model="selectedTime"
          />
        </div>
      </div>

      <div class="input-group">
        <label>备注 (可选)</label>
        <textarea
          v-model="notes"
          class="note-input"
          placeholder="添加备注..."
          maxlength="100"
        ></textarea>
      </div>
    </div>

    <div class="save-btn" @click="saveRecord">
      <span>保存记录</span>
    </div>

    <div class="history-section">
      <div class="section-header">
        <span>历史记录</span>
      </div>
      <div class="record-list">
        <div
          v-for="(record, index) in filteredRecords"
          :key="record.id"
          class="record-item"
          :class="{ good: record.value <= 7.8, bad: record.value > 7.8 }"
        >
          <div class="record-main">
            <div class="record-icon">{{ record.type === 'fasting' ? '🩺' : '🍽️' }}</div>
            <div class="record-info">
              <span class="record-value">{{ record.value }} {{ record.unit }}</span>
              <span class="record-time">{{ formatTime(record.timestamp) }}</span>
            </div>
          </div>
          <div class="record-meta">
            <span>{{ record.type === 'fasting' ? '空腹' : getMealLabel(record.mealType!) }}</span>
          </div>
        </div>
      </div>
      <div v-if="filteredRecords.length === 0" class="empty-state">
        <span>暂无记录</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useStore } from '@/stores'
import AppHeader from '@/components/AppHeader.vue'

const store = useStore()

const currentType = ref<'fasting' | 'postmeal'>('fasting')
const currentMeal = ref<'breakfast' | 'lunch' | 'dinner' | 'snack' | undefined>()
const inputValue = ref<number>(0)
const currentUnit = ref<'mmol/L' | 'mg/dL'>('mmol/L')
const selectedTime = ref<string>('')
const notes = ref('')
const showDatePicker = ref(false)

const filteredRecords = computed(() => {
  return store.bloodSugarRecords.slice(-20).reverse()
})

const displayValue = computed(() => inputValue.value.toFixed(1))
const isGood = computed(() => {
  if (currentType.value === 'fasting') {
    return inputValue.value >= 3.9 && inputValue.value <= 5.6
  } else {
    return inputValue.value <= 7.8
  }
})

function getTypeLabel(type: string) {
  const labels: Record<string, string> = {
    breakfast: '早餐',
    lunch: '午餐',
    dinner: '晚餐',
    snack: '加餐'
  }
  return labels[type] || ''
}

function getMealLabel(type?: string) {
  const labels: Record<string, string> = {
    breakfast: '早餐',
    lunch: '午餐',
    dinner: '晚餐',
    snack: '加餐'
  }
  return labels[type || ''] || ''
}

function formatTime(timestamp: number) {
  const date = new Date(timestamp)
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
}

function saveRecord() {
  if (!inputValue.value || inputValue.value <= 0) {
    alert('请输入有效数值')
    return
  }

  const record = {
    id: Date.now().toString(),
    timestamp: Date.now(),
    type: currentType.value,
    mealType: currentMeal.value,
    value: inputValue.value,
    unit: currentUnit.value,
    recordDate: new Date().toISOString().split('T')[0],
    notes: notes.value || undefined
  }

  store.bloodSugarRecords.push(record)
  localStorage.setItem('bloodSugarRecords', JSON.stringify(store.bloodSugarRecords))

  const isGood = currentType.value === 'fasting'
    ? inputValue.value >= 3.9 && inputValue.value <= 5.6
    : inputValue.value <= 7.8

  alert(isGood ? '✓ 记录成功：血糖数值在正常范围内' : '⚠️ 记录成功：血糖数值超出正常范围')

  inputValue.value = 0
  currentMeal.value = undefined
  notes.value = ''
  selectedTime.value = ''
  currentType.value = 'fasting'
}

onMounted(() => {
  store.init()
  const now = new Date()
  selectedTime.value = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
})
</script>

<style scoped>
.blood-page {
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

.type-tabs {
  display: flex;
  gap: 16px;
  margin-bottom: 48px;
  flex-wrap: wrap;
}

.tab-item {
  flex: 1 1 calc(50% - 8px);
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 12px;
  font-size: 20px;
  color: #666;
  transition: all 0.3s;
  cursor: pointer;
}

.tab-item.active {
  background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%);
  color: #fff;
  font-weight: 600;
}

.type-sub {
  flex: 1 1 calc(25% - 8px);
}

.reading-section {
  text-align: center;
  padding: 48px 0;
  background: #fff;
  border-radius: 16px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.reading-value {
  font-size: 64px;
  font-weight: 700;
  color: #333;
  display: block;
}

.reading-value.good {
  color: #4CAF50;
}

.reading-value.bad {
  color: #FF5722;
}

.reading-unit {
  font-size: 16px;
  color: #999;
  margin-top: 16px;
  display: block;
}

.input-section {
  background: #fff;
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.input-group {
  margin-bottom: 24px;
}

.input-group:last-child {
  margin-bottom: 0;
}

.input-group label {
  display: block;
  font-size: 16px;
  color: #666;
  margin-bottom: 12px;
}

.input-wrapper {
  display: flex;
  gap: 12px;
  align-items: center;
}

.value-input {
  flex: 1;
  height: 48px;
  padding: 0 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 20px;
}

.unit-select {
  height: 48px;
  padding: 0 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  background: #fff;
  font-size: 16px;
}

.time-picker {
  width: 100%;
}

.time-picker input {
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
}

.note-input {
  width: 100%;
  min-height: 80px;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  resize: vertical;
}

.save-btn {
  height: 56px;
  background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.save-btn:active {
  transform: scale(0.98);
}

.save-btn span {
  font-size: 18px;
  color: #fff;
  font-weight: 600;
}

.history-section {
  background: #fff;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid #f5f5f5;
}

.section-header span {
  font-size: 24px;
  font-weight: 600;
  color: #333;
}

.record-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.record-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 12px;
  transition: transform 0.2s;
}

.record-item:active {
  transform: scale(0.98);
}

.record-item.good {
  background: #F9FBE7;
}

.record-item.bad {
  background: #FFE0B2;
}

.record-main {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
}

.record-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #E3F2FD;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.record-info {
  flex: 1;
}

.record-value {
  display: block;
  font-size: 24px;
  font-weight: 600;
  color: #333;
}

.record-time {
  display: block;
  font-size: 14px;
  color: #999;
  margin-top: 4px;
}

.record-meta {
  margin-left: 16px;
}

.record-meta span {
  font-size: 14px;
  color: #999;
  background: #f5f5f5;
  padding: 6px 12px;
  border-radius: 6px;
}

.empty-state {
  text-align: center;
  padding: 48px 0;
  color: #999;
  font-size: 16px;
}
</style>