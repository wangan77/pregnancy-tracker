import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { FoodItem, BloodSugarRecord, PregnancyInfo, MealRecord } from '@/data/types'

export const useStore = defineStore('main', () => {
  // 孕期信息
  const pregnancyInfo = ref<PregnancyInfo>({
    startDate: '',
    currentWeek: 0,
    estimatedDueDate: '',
    currentWeight: 0,
    plannedWeightGain: 12,
    lastPeriod: new Date()
  })

  // 血糖记录
  const bloodSugarRecords = ref<BloodSugarRecord[]>([])

  // 饮食记录
  const mealRecords = ref<MealRecord[]>([])

  // 食物分类
  const foodCategories = [
    { id: 'carbs', name: '碳水化合物', icon: '🍚', color: '#FF9800' },
    { id: 'protein', name: '蛋白质', icon: '🍗', color: '#4CAF50' },
    { id: 'fat', name: '健康脂肪', icon: '🥑', color: '#FF5722' },
    { id: 'vegetables', name: '蔬菜', icon: '🥬', color: '#8BC34A' },
    { id: 'fruits', name: '水果', icon: '🍎', color: '#E91E63' },
    { id: 'dairy', name: '乳制品', icon: '🥛', color: '#2196F3' },
    { id: 'snacks', name: '加餐零食', icon: '🍪', color: '#9C27B0' }
  ]

  // 食物数据库
  const foodDatabase = ref<FoodItem[]>([
    // 碳水化合物
    { id: '1', name: '米饭', category: 'carbs', calories: 130, servingSize: 100 },
    { id: '2', name: '面条', category: 'carbs', calories: 110, servingSize: 100 },
    { id: '3', name: '馒头', category: 'carbs', calories: 220, servingSize: 100 },
    { id: '4', name: '红薯', category: 'carbs', calories: 86, servingSize: 100 },
    { id: '5', name: '燕麦片', category: 'carbs', calories: 369, servingSize: 100 },
    // 蛋白质
    { id: '6', name: '鸡肉', category: 'protein', calories: 165, servingSize: 100 },
    { id: '7', name: '牛肉', category: 'protein', calories: 250, servingSize: 100 },
    { id: '8', name: '鸡蛋', category: 'protein', calories: 155, servingSize: 100 },
    { id: '9', name: '鱼', category: 'protein', calories: 206, servingSize: 100 },
    { id: '10', name: '豆腐', category: 'protein', calories: 76, servingSize: 100 },
    // 蔬菜
    { id: '11', name: '西兰花', category: 'vegetables', calories: 34, servingSize: 100 },
    { id: '12', name: '菠菜', category: 'vegetables', calories: 23, servingSize: 100 },
    { id: '13', name: '番茄', category: 'vegetables', calories: 18, servingSize: 100 },
    { id: '14', name: '黄瓜', category: 'vegetables', calories: 16, servingSize: 100 },
    { id: '15', name: '胡萝卜', category: 'vegetables', calories: 41, servingSize: 100 },
    // 水果
    { id: '16', name: '苹果', category: 'fruits', calories: 52, servingSize: 100 },
    { id: '17', name: '香蕉', category: 'fruits', calories: 89, servingSize: 100 },
    { id: '18', name: '草莓', category: 'fruits', calories: 32, servingSize: 100 },
    { id: '19', name: '橙子', category: 'fruits', calories: 47, servingSize: 100 },
    { id: '20', name: '葡萄', category: 'fruits', calories: 69, servingSize: 100 },
    // 乳制品
    { id: '21', name: '牛奶', category: 'dairy', calories: 54, servingSize: 100 },
    { id: '22', name: '酸奶', category: 'dairy', calories: 59, servingSize: 100 },
    { id: '23', name: '奶酪', category: 'dairy', calories: 402, servingSize: 100 },
    // 加餐零食
    { id: '24', name: '坚果', category: 'snacks', calories: 607, servingSize: 30 },
    { id: '25', name: '全麦面包', category: 'snacks', calories: 247, servingSize: 100 }
  ])

  // 计算属性
  const totalCaloriesToday = computed(() => {
    const today = new Date().toDateString()
    const todayRecords = mealRecords.value.filter(m => new Date(m.recordDate).toDateString() === today)
    return todayRecords.reduce((sum, meal) => {
      const food = foodDatabase.value.find(f => f.id === meal.foodId)
      return sum + (food ? food.calories * (meal.amount / food.servingSize) : 0)
    }, 0)
  })

  const averageBG = computed(() => {
    if (bloodSugarRecords.value.length === 0) return null
    const sum = bloodSugarRecords.value.reduce((acc, r) => acc + r.value, 0)
    return Math.round(sum / bloodSugarRecords.value.length)
  })

  const bgInRange = computed(() => {
    if (!averageBG.value) return null
    // 孕期血糖参考范围
    return averageBG.value >= 3.3 && averageBG.value <= 7.8
  })

  // 动作
  function addBloodSugarRecord(record: BloodSugarRecord) {
    bloodSugarRecords.value.push(record)
    localStorage.setItem('bloodSugarRecords', JSON.stringify(bloodSugarRecords.value))
  }

  function addMealRecord(record: MealRecord) {
    mealRecords.value.push(record)
    localStorage.setItem('mealRecords', JSON.stringify(mealRecords.value))
  }

  function updatePregnancyInfo(info: Partial<PregnancyInfo>) {
    pregnancyInfo.value = { ...pregnancyInfo.value, ...info }
    localStorage.setItem('pregnancyInfo', JSON.stringify(pregnancyInfo.value))
  }

  function searchFood(query: string): FoodItem[] {
    const lowerQuery = query.toLowerCase()
    return foodDatabase.value.filter(food =>
      food.name.toLowerCase().includes(lowerQuery)
    )
  }

  function getCategoryIcon(category: string) {
    return foodCategories.find(c => c.id === category)?.icon || '🍽️'
  }

  function getCategoryName(category: string) {
    return foodCategories.find(c => c.id === category)?.name || category
  }

  // 初始化
  function init() {
    // 从本地存储加载数据
    const savedPregnancyInfo = localStorage.getItem('pregnancyInfo')
    if (savedPregnancyInfo) {
      pregnancyInfo.value = JSON.parse(savedPregnancyInfo)
    }

    const savedBloodSugar = localStorage.getItem('bloodSugarRecords')
    if (savedBloodSugar) {
      bloodSugarRecords.value = JSON.parse(savedBloodSugar)
    }

    const savedMeals = localStorage.getItem('mealRecords')
    if (savedMeals) {
      mealRecords.value = JSON.parse(savedMeals)
    }
  }

  return {
    pregnancyInfo,
    bloodSugarRecords,
    mealRecords,
    totalCaloriesToday,
    averageBG,
    bgInRange,
    foodCategories,
    foodDatabase,
    addBloodSugarRecord,
    addMealRecord,
    updatePregnancyInfo,
    searchFood,
    getCategoryIcon,
    getCategoryName,
    init
  }
})