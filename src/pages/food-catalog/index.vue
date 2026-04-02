<template>
  <div class="catalog-page">
    <AppHeader title="食物库" />
    <h1 class="page-title">食物库</h1>

    <div class="food-list">
      <div
        v-for="food in allFoods"
        :key="food.id"
        class="food-item"
        @click="showFoodDetail(food)"
      >
        <div class="food-icon">{{ food.icon }}</div>
        <div class="food-info">
          <span class="food-name">{{ food.name }}</span>
          <span class="food-cal">{{ food.calories }} kcal/100g</span>
        </div>
        <div class="food-action">+</div>
      </div>
    </div>

    <div class="food-info-section">
      <h2 class="section-title">食物分类说明</h2>
      <div class="category-legend">
        <div class="legend-item">
          <span class="legend-icon">🍚</span>
          <span class="legend-name">碳水化合物</span>
          <span class="legend-desc">米饭、面条、面包等主食</span>
        </div>
        <div class="legend-item">
          <span class="legend-icon">🍗</span>
          <span class="legend-name">蛋白质</span>
          <span class="legend-desc">鸡肉、牛肉、鱼、蛋等</span>
        </div>
        <div class="legend-item">
          <span class="legend-icon">🥬</span>
          <span class="legend-name">蔬菜</span>
          <span class="legend-desc">各类新鲜蔬菜</span>
        </div>
        <div class="legend-item">
          <span class="legend-icon">🍎</span>
          <span class="legend-name">水果</span>
          <span class="legend-desc">健康水果选择</span>
        </div>
        <div class="legend-item">
          <span class="legend-icon">🥛</span>
          <span class="legend-name">乳制品</span>
          <span class="legend-desc">牛奶、酸奶等</span>
        </div>
        <div class="legend-item">
          <span class="legend-icon">🍪</span>
          <span class="legend-name">加餐零食</span>
          <span class="legend-desc">适量加餐选择</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'

interface Food {
  id: string
  name: string
  category: string
  calories: number
  servingSize: number
  icon: string
}

const allFoods: Food[] = [
  { id: '1', name: '米饭', category: '碳', calories: 130, servingSize: 100, icon: '🍚' },
  { id: '2', name: '面条', category: '碳', calories: 110, servingSize: 100, icon: '🍜' },
  { id: '3', name: '馒头', category: '碳', calories: 220, servingSize: 100, icon: '🥟' },
  { id: '4', name: '红薯', category: '碳', calories: 86, servingSize: 100, icon: '🥔' },
  { id: '5', name: '燕麦片', category: '碳', calories: 369, servingSize: 100, icon: '🌾' },
  { id: '6', name: '鸡肉', category: '蛋', calories: 165, servingSize: 100, icon: '🍗' },
  { id: '7', name: '牛肉', category: '蛋', calories: 250, servingSize: 100, icon: '🥩' },
  { id: '8', name: '鸡蛋', category: '蛋', calories: 155, servingSize: 100, icon: '🥚' },
  { id: '9', name: '鱼', category: '蛋', calories: 206, servingSize: 100, icon: '🐟' },
  { id: '10', name: '豆腐', category: '蛋', calories: 76, servingSize: 100, icon: '🧈' },
  { id: '11', name: '西兰花', category: '蔬', calories: 34, servingSize: 100, icon: '🥦' },
  { id: '12', name: '菠菜', category: '蔬', calories: 23, servingSize: 100, icon: '🥬' },
  { id: '13', name: '番茄', category: '蔬', calories: 18, servingSize: 100, icon: '🍅' },
  { id: '14', name: '黄瓜', category: '蔬', calories: 16, servingSize: 100, icon: '🥒' },
  { id: '15', name: '胡萝卜', category: '蔬', calories: 41, servingSize: 100, icon: '🥕' },
  { id: '16', name: '苹果', category: '水', calories: 52, servingSize: 100, icon: '🍎' },
  { id: '17', name: '香蕉', category: '水', calories: 89, servingSize: 100, icon: '🍌' },
  { id: '18', name: '草莓', category: '水', calories: 32, servingSize: 100, icon: '🍓' },
  { id: '19', name: '橙子', category: '水', calories: 47, servingSize: 100, icon: '🍊' },
  { id: '20', name: '牛奶', category: '奶', calories: 54, servingSize: 100, icon: '🥛' },
  { id: '21', name: '酸奶', category: '奶', calories: 59, servingSize: 100, icon: '🍶' },
  { id: '22', name: '奶酪', category: '奶', calories: 402, servingSize: 100, icon: '🧀' },
  { id: '23', name: '坚果', category: '点', calories: 607, servingSize: 30, icon: '🥜' },
  { id: '24', name: '全麦面包', category: '点', calories: 247, servingSize: 100, icon: '🍞' }
]

function showFoodDetail(food: Food) {
  const categoryNames: Record<string, string> = {
    '碳': '碳水化合物',
    '蛋': '蛋白质',
    '蔬': '蔬菜',
    '水': '水果',
    '奶': '乳制品',
    '点': '加餐零食'
  }
  alert(`${food.name}\n\n热量: ${food.calories} kcal/100g\n分类: ${categoryNames[food.category] || food.category}\n份量: ${food.servingSize}g`)
}
</script>

<style scoped>
.catalog-page {
  min-height: 100vh;
  padding: 32px;
  background: #f5f5f5;
}

.page-title {
  font-size: 32px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
  text-align: center;
}

.food-list {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 24px;
}

.food-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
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

.food-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #FFE0B2 0%, #FFB74D 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
}

.food-info {
  flex: 1;
}

.food-name {
  display: block;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.food-cal {
  display: block;
  font-size: 14px;
  color: #999;
}

.food-action {
  width: 48px;
  height: 48px;
  background: #4CAF50;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #fff;
}

.food-info-section {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  text-align: center;
}

.category-legend {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 8px;
  cursor: pointer;
}

.legend-icon {
  font-size: 28px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.legend-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  min-width: 80px;
}

.legend-desc {
  font-size: 14px;
  color: #666;
}

.save-btn {
  height: 56px;
  background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.save-btn:active {
  transform: scale(0.98);
}

/* 确保所有元素都有点击区域 */
.food-item,
.legend-item,
.save-btn {
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}

/* 防止触摸设备上双击缩放 */
.food-item:active,
.legend-item:active,
.save-btn:active {
  transform: scale(0.98);
}

/* 确保页面可滚动 */
.catalog-page {
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}
</style>