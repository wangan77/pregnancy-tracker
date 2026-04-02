<template>
  <div class="home-page">
    <div class="header">
      <div class="greeting">
        <span class="greeting-text">早安，准妈妈</span>
        <span class="greeting-sub"></span>
      </div>
      <div class="week-info" @click="showPregnancyInfo = true">
        <span class="week-num">第 {{ pregnancyInfo.currentWeek }} 周</span>
        <span class="week-date">{{ estimatedDueDate }}</span>
      </div>
    </div>

    <div class="summary-cards">
      <div class="card calorie-card" @click="navigateTo('/dietary')">
        <div class="card-icon">🔥</div>
        <div class="card-content">
          <span class="card-label">今日摄入</span>
          <span class="card-value">{{ totalCaloriesToday }} kcal</span>
        </div>
      </div>
      <div class="card bg-card" @click="navigateTo('/blood-sugar')">
        <div class="card-icon">🩺</div>
        <div class="card-content">
          <span class="card-label">平均血糖</span>
          <span class="card-value">
            {{ averageBG }} {{ averageBG && bgInRange ? '✓' : '✗' }}
          </span>
        </div>
      </div>
    </div>

    <div class="quick-actions">
      <div class="action-item" @click="navigateTo('/blood-sugar')">
        <div class="action-icon bg-blue">🩺</div>
        <span class="action-label">测量血糖</span>
      </div>
      <div class="action-item" @click="navigateTo('/dietary')">
        <div class="action-icon bg-orange">🍚</div>
        <span class="action-label">记录饮食</span>
      </div>
      <div class="action-item" @click="navigateTo('/food-catalog')">
        <div class="action-icon bg-green">📚</div>
        <span class="action-label">食物库</span>
      </div>
      <div class="action-item" @click="navigateTo('/statistics')">
        <div class="action-icon bg-purple">📊</div>
        <span class="action-label">健康统计</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useStore } from '@/stores'
import { useRouter } from 'vue-router'

const store = useStore()
const router = useRouter()

const pregnancyInfo = computed(() => store.pregnancyInfo)
const totalCaloriesToday = computed(() => store.totalCaloriesToday)
const averageBG = computed(() => store.averageBG)
const bgInRange = computed(() => store.bgInRange)

const estimatedDueDate = computed(() => pregnancyInfo.value.estimatedDueDate || '未设置')

function navigateTo(url: string) {
  router.push(url)
}

onMounted(() => {
  store.init()
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  padding: 32px;
  background: linear-gradient(180deg, #fff8f0 0%, #f5f5f5 100%);
}

.header {
  margin-bottom: 32px;

  .greeting {
    .greeting-text {
      font-size: 48px;
      font-weight: 600;
      color: #333;
      display: block;
    }

    .greeting-sub {
      font-size: 28px;
      color: #999;
      margin-top: 8px;
      display: block;
    }
  }

  .week-info {
    background: linear-gradient(135deg, #FFE57F 0%, #FFD54F 100%);
    border-radius: 24px;
    padding: 24px 32px;
    margin-top: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .week-num {
      font-size: 64px;
      font-weight: 700;
      color: #fff;
    }

    .week-date {
      font-size: 28px;
      color: #fff;
    }
  }
}

.summary-cards {
  display: flex;
  gap: 24px;
  margin-bottom: 32px;

  .card {
    flex: 1;
    background: #fff;
    border-radius: 24px;
    padding: 32px;
    display: flex;
    align-items: center;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
    transition: all 0.3s;

    &:active {
      transform: scale(0.98);
    }

    .card-icon {
      font-size: 48px;
      margin-right: 24px;
    }

    .calorie-card .card-icon {
      background: linear-gradient(135deg, #FFF3E0 0%, #FFE0B2 100%);
      border-radius: 50%;
      padding: 16px;
    }

    .bg-card .card-icon {
      background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%);
      border-radius: 50%;
      padding: 16px;
    }

    .card-content {
      flex: 1;

      .card-label {
        font-size: 24px;
        color: #999;
        display: block;
        margin-bottom: 8px;
      }

      .card-value {
        font-size: 40px;
        font-weight: 600;
        color: #333;
        display: block;
      }
    }
  }
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;

  .action-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px 16px;
    background: #fff;
    border-radius: 16px;
    transition: all 0.3s;

    &:active {
      transform: scale(0.95);
      background: #f9f9f9;
    }

    .action-icon {
      width: 88px;
      height: 88px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 40px;
      margin-bottom: 16px;
    }

    .bg-blue {
      background: linear-gradient(135deg, #64B5F6 0%, #42A5F5 100%);
    }

    .bg-orange {
      background: linear-gradient(135deg, #FFB74D 0%, #FFA726 100%);
    }

    .bg-green {
      background: linear-gradient(135deg, #81C784 0%, #66BB6A 100%);
    }

    .bg-purple {
      background: linear-gradient(135deg, #BA68C8 0%, #AB47BC 100%);
    }

    .action-label {
      font-size: 24px;
      color: #666;
    }
  }
}
</style>
