<template>
  <div class="stats-page">
    <AppHeader title="健康统计" />
    <h1 class="page-title">健康统计</h1>

    <div class="stats-card">
      <div class="card-header">
        <span>今日营养摄入</span>
      </div>
      <div class="stat-row">
        <div class="stat-item">
          <span class="stat-value">{{ totalCaloriesToday }}</span>
          <span class="stat-label">热量</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-value">{{ maxCaloriesToday }}/2000</span>
          <span class="stat-label">目标</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-value">{{ mealRecords.length }}</span>
          <span class="stat-label">餐次</span>
        </div>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: (totalCaloriesToday / 2000) * 100 + '%' }"></div>
      </div>
      <div class="progress-label">
        <span>已摄入 {{ totalCaloriesToday }} / 2000 kcal</span>
      </div>
    </div>

    <div class="stats-card">
      <div class="card-header">
        <span>血糖趋势</span>
        <div class="trend-info">
          <span>平均: {{ averageBG }} mmol/L</span>
          <span :class="averageBG && bgInRange ? 'good' : 'bad'">
            ({{ averageBG && bgInRange ? '正常' : '偏高' }})
          </span>
        </div>
      </div>
      <div class="trend-chart">
        <div class="chart-line"></div>
      </div>
      <div class="chart-labels">
        <span>{{ formatDate(timeline[0]) }}</span>
        <span>{{ formatDate(timeline[Math.floor(timeline.length / 2)]) }}</span>
        <span>{{ formatDate(timeline[timeline.length - 1]) }}</span>
      </div>
    </div>

    <div class="stats-card">
      <div class="card-header">
        <span>营养成分</span>
      </div>
      <div class="nutrient-grid">
        <div
          v-for="cat in store.foodCategories"
          :key="cat.id"
          class="nutrient-item"
        >
          <div class="nutrient-icon">{{ cat.icon }}</div>
          <span class="nutrient-name">{{ cat.name }}</span>
          <span class="nutrient-value">{{ getNutrientValue(cat.id) }} kcal</span>
        </div>
      </div>
    </div>

    <div class="stats-card">
      <div class="card-header">
        <span>孕期进度</span>
        <span>{{ pregnancyInfo.currentWeek }} 周</span>
      </div>
      <div class="pregnancy-timeline">
        <div v-for="i in 10" :key="i" class="timeline-item" :class="{ completed: i <= pregnancyInfo.currentWeek }">
          <span>{{ i }}</span>
        </div>
        <div v-for="i in 2" :key="`end-${i}`" class="timeline-item" :class="{ completed: pregnancyInfo.currentWeek >= 38 }">
          <span>孕末期</span>
        </div>
      </div>
      <div class="timeline-labels">
        <span>孕早期</span>
        <span>孕中期</span>
        <span>孕晚期</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useStore } from '@/stores'
import AppHeader from '@/components/AppHeader.vue'

const store = useStore()

const totalCaloriesToday = computed(() => store.totalCaloriesToday)
const maxCaloriesToday = computed(() => Math.min(totalCaloriesToday.value, 2000))
const averageBG = computed(() => store.averageBG)
const bgInRange = computed(() => store.bgInRange)
const pregnancyInfo = computed(() => store.pregnancyInfo)
const mealRecords = computed(() => store.mealRecords)
const bloodSugarRecords = computed(() => store.bloodSugarRecords)

const timeline = computed(() => {
  return bloodSugarRecords.value.map(r => r.recordDate!)
})

const getNutrientValue = (category: string) => {
  const categoryMeals = mealRecords.value.filter(m => m.category === category)
  return categoryMeals.reduce((sum, meal) => sum + meal.calories, 0)
}

function formatDate(timestamp: string) {
  const date = new Date(timestamp)
  return `${date.getMonth() + 1}/${date.getDate()}`
}

onMounted(() => {
  store.init()
})
</script>

<style scoped>
.stats-page {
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

.stats-card {
  background: #fff;
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.card-header span:first-child {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.trend-info {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
}

.trend-info .good {
  color: #4CAF50;
}

.trend-info .bad {
  color: #FF5722;
}

.stat-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-item .stat-value {
  display: block;
  font-size: 32px;
  font-weight: 700;
  color: #4285F4;
}

.stat-item .stat-label {
  display: block;
  font-size: 12px;
  color: #999;
  margin-top: 8px;
}

.stat-divider {
  width: 1px;
  height: 48px;
  background: #e0e0e0;
}

.progress-bar {
  height: 12px;
  background: #f0f0f0;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 12px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4285F4 0%, #6699FF 100%);
  border-radius: 6px;
  transition: width 0.3s;
}

.progress-label {
  text-align: right;
  font-size: 12px;
  color: #999;
}

.trend-chart {
  height: 200px;
  background: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 12px;
  position: relative;
}

.chart-line {
  position: absolute;
  width: 100%;
  height: 80%;
  top: 10%;
}

.chart-labels {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #999;
}

.nutrient-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.nutrient-item {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.nutrient-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.nutrient-name {
  font-size: 14px;
  color: #666;
}

.nutrient-value {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.pregnancy-timeline {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 24px 0;
}

.timeline-item {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}

.timeline-item.completed {
  background: #4CAF50;
}

.timeline-labels {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #999;
  padding: 0 8px;
}
</style>