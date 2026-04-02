// 类型定义

export interface FoodItem {
  id: string
  name: string
  category: string
  calories: number
  servingSize: number
}

export interface BloodSugarRecord {
  id: string
  timestamp: number
  recordDate?: string
  type: 'fasting' | 'postmeal'
  mealType?: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  value: number
  unit: 'mg/dL' | 'mmol/L'
  notes?: string
}

export interface PregnancyInfo {
  startDate: string // 孕期开始日期字符串
  currentWeek: number
  estimatedDueDate: string
  currentWeight: number
  plannedWeightGain: number
  lastPeriod: Date
}

export interface MealRecord {
  id: string
  timestamp: number
  recordDate?: string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  foodId: string
  foodName: string
  amount: number // 克数或份
  category: Food['category']
  calories: number
  notes?: string
}

export interface Food {
  id: string
  name: string
  category: string
  caloriesPer100g: number
}