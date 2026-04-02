<template>
  <div class="dietary-page">
    <AppHeader title="饮食记录" />
    <div class="page-title">饮食记录</div>

    <div class="date-selector">
      <span>{{ selectedDate }}</span>
    </div>

    <div class="meal-tabs">
      <div
        v-for="meal in mealTypes"
        :key="meal.value"
        class="tab-item"
        :class="{ active: currentMeal === meal.value }"
        @click="currentMeal = meal.value"
      >
        <span>{{ meal.label }}</span>
      </div>
    </div>

    <div class="food-list">
      <div
        v-for="food in allFoods"
        :key="food.id"
        class="food-item"
        @click="addFood(food)"
      >
        <div class="food-wrapper">
          <div class="food-icon">{{ food.icon }}</div>
          <div class="food-info">
            <span class="food-name">{{ food.name }}</span>
            <span class="food-cal">{{ food.calories }} kcal/100g</span>
          </div>
          <div class="food-action">+</div>
        </div>
      </div>
    </div>

    <div v-if="currentMeals.length > 0" class="recorded-section">
      <h2 class="section-title">今日已记录</h2>
      <div class="meal-list">
        <div
          v-for="meal in currentMeals"
          :key="meal.id"
          class="meal-item"
        >
          <div class="meal-main">
            <span class="meal-name">{{ meal.name }}</span>
            <span class="meal-cal">{{ meal.calories }} kcal</span>
          </div>
          <div class="meal-controls">
            <div class="control-btn" @click="removeMeal(meal)">-</div>
            <span class="control-amount">{{ meal.amount }}g</span>
            <div class="control-btn" @click="addMeal(meal)">+</div>
          </div>
        </div>
      </div>
    </div>

    <div class="total-info">
      <span>今日累计: <strong>{{ totalCalories }} kcal</strong></span>
    </div>

    <div class="save-btn" @click="saveMeals">
      <span>保存记录</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import AppHeader from '@/components/AppHeader.vue'

interface Food {
  id: string
  name: string
  category: string
  calories: number
  servingSize: number
  icon: string
}

const mealTypes = [
  { value: '早餐', label: '早餐' },
  { value: '午餐', label: '午餐' },
  { value: '晚餐', label: '晚餐' },
  { value: '加餐', label: '加餐' }
]

const allFoods: Food[] = [
  { id: '1', name: '米饭', category: 'carbs', calories: 130, servingSize: 100, icon: '🍚' },
  { id: '2', name: '面条', category: 'carbs', calories: 110, servingSize: 100, icon: '🍜' },
  { id: '3', name: '馒头', category: 'carbs', calories: 220, servingSize: 100, icon: '🥟' },
  { id: '4', name: '红薯', category: 'carbs', calories: 86, servingSize: 100, icon: '🥔' },
  { id: '5', name: '燕麦片', category: 'carbs', calories: 369, servingSize: 100, icon: '🌾' },
  { id: '6', name: '鸡肉', category: 'protein', calories: 165, servingSize: 100, icon: '🍗' },
  { id: '7', name: '牛肉', category: 'protein', calories: 250, servingSize: 100, icon: '🥩' },
  { id: '8', name: '鸡蛋', category: 'protein', calories: 155, servingSize: 100, icon: '🥚' },
  { id: '9', name: '鱼', category: 'protein', calories: 206, servingSize: 100, icon: '🐟' },
  { id: '10', name: '豆腐', category: 'protein', calories: 76, servingSize: 100, icon: '🧈' },
  { id: '11', name: '西兰花', category: 'vegetables', calories: 34, servingSize: 100, icon: '🥦' },
  { id: '12', name: '菠菜', category: 'vegetables', calories: 23, servingSize: 100, icon: '🥬' },
  { id: '13', name: '番茄', category: 'vegetables', calories: 18, servingSize: 100, icon: '🍅' },
  { id: '14', name: '黄瓜', category: 'vegetables', calories: 16, servingSize: 100, icon: '🥒' },
  { id: '15', name: '胡萝卜', category: 'vegetables', calories: 41, servingSize: 100, icon: '🥕' },
  { id: '16', name: '苹果', category: 'food', calories: 52, servingSize: 100, icon: '🍎' },
  { id: '17', name: '香蕉', category: 'fruit', calories: 89, servingSize: 100, icon: '🍌' },
  { id: '18', name: '草莓', category: 'fruit', calories: 32, servingSize: 100, icon: '🍓' },
  { id: '19', name: '橙子', category: 'fruit', calories: 47, servingSize: 100, icon: '🍊' },
  { id: '20', name: '牛奶', category: 'dairy', calories: 54, servingSize: 100, icon: '🥛' },
  { id: '21', name: '酸奶', category: 'dairy', calories: 59, servingSize: 100, icon: '🍶' },
  { id: '22', name: '奶酪', category: 'dairy', calories: 402, servingSize: 100, icon: '🧀' },
  { id: '23', name: '坚果', category: 'snacks', calories: 607, servingSize: 30, icon: '🥜' },
  { id: '24', name: '全麦面包', category: 'snacks', calories: 247, servingSize: 100, icon: '🍞' }
]

const currentMeal = ref('早餐')
const selectedDate = ref(new Date().toISOString().split('T')[0])
const currentMeals = ref<Array<{ id: string, name: string, calories: number, amount: number }>>([])

const selectedDateFormatted = computed(() => {
  const date = new Date(selectedDate.value)
  return date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' })
})

const todayMeals = computed(() => {
  return currentMeals.value.filter(m =>
    new Date(m.id).toDateString() === new Date(selectedDate.value).toDateString()
  )
})

const totalCalories = computed(() => {
  return currentMeals.value.reduce((sum, m) => sum + m.calories, 0)
})

function addFood(food: Food) {
  const existing = currentMeals.value.find(m => m.id === food.id)
  if (existing) {
    existing.amount += 10
    existing.calories = Math.round(existing.calories + food.calories * 10 / food.servingSize)
  } else {
    currentMeals.value.push({
      id: `${Date.now()}-${food.id}`,
      name: food.name,
      calories: Math.round(food.calories * 100 / food.servingSize),
      amount: 100
    })
  }
  alert(`${food.name} 已添加`)
}

function removeMeal(meal: any) {
  currentMeals.value = currentMeals.value.filter(m => m.id !== meal.id)
}

function addMeal(meal: any) {
  meal.amount += 10
  meal.calories += Math.round(meal.calories * 10 / meal.amount * 10)
}

function saveMeals() {
  if (currentMeals.value.length === 0) {
    alert('请先选择食物')
    return
  }
  alert('今日记录已保存！')
  currentMeals.value = []
}

onMounted(() => {
  console.log('dietary 页面加载完成')
})
</script>

<style scoped>
.dietary-page {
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

.date-selector {
  background: linear-gradient(135deg, #FFE57F 0%, #FFD54F 100%);
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 24px;
  text-align: center;
}

.date-selector span {
  font-size: 16px;
  font-weight: 500;
  color: #fff;
}

.meal-tabs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.tab-item {
  padding: 16px;
  background: #e0e0e0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.tab-item.active {
  background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%);
  color: #fff;
  font-weight: 600;
}

.food-list {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 24px;
}

.food-item {
  padding: 16px;
  border-bottom: 1px solid #f5f5f5;
  cursor: pointer;
  transition: background 0.2s;
}

.food-item:last-child {
  border-bottom: none;
}

.food-item:active {
  background: #fafafa;
}

.food-wrapper {
  display: flex;
  align-items: center;
  gap: 16px;
}

.food-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #FFE0B2;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.food-info {
  flex: 1;
}

.food-name {
  display: block;
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

.food-cal {
  display: block;
  font-size: 12px;
  color: #999;
}

.food-action {
  width: 36px;
  height: 36px;
  background: #4CAF50;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}

.recorded-section {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 24px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid #f5f5f5;
}

.meal-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.meal-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #f9f9f9;
  border-radius: 8px;
  cursor: pointer;
}

.meal-main {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.meal-name {
  font-size: 16px;
  color: #333;
}

.meal-cal {
  font-size: 14px;
  color: #999;
}

.meal-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.control-btn {
  width: 36px;
  height: 36px;
  background: #fff;
  border: 2px solid #ddd;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #666;
  cursor: pointer;
}

.control-btn:active {
  background: #4CAF50;
  color: #fff;
}

.control-amount {
  font-size: 16px;
  color: #333;
  min-width: 48px;
  text-align: center;
}

.total-info {
  text-align: center;
  font-size: 16px;
  margin-bottom: 24px;
  padding: 16px;
  background: #4CAF50;
  border-radius: 12px;
  color: #fff;
  font-weight: 600;
}

.save-btn {
  height: 56px;
  background: linear-gradient(135deg, #FF9800 0%, #FF9800 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  margin-top: 32px;
}

.save-btn:active {
  transform: scale(0.98);
}

/* 确保所有元素都有点击区域 */
.food-item,
.tab-item,
.control-btn,
.date-selector,
.save-btn {
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}

/* 防止触摸设备上双击缩放 */
.food-item:active,
.tab-item:active,
.save-btn:active {
  transform: scale(0.98);
  background: #ffe082;
}

/* 确保页面内容可滚动 */
.dietary-page {
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}
</style>