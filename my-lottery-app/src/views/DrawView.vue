<template>
  <div class="draw-page">
    <van-nav-bar title="幸运抽奖" left-arrow @click-left="$router.back()" class="custom-nav" />

    <div class="rules-btn" @click="showRules = true">
      <van-icon name="question-o" /> 规则说明
    </div>

    <div class="draw-main">
      <div class="brand-info">
        <!-- <h2 class="title">TECH CONNECT</h2> -->
        <p class="subtitle">感谢您的参与，点击下方 GO 开始抽奖</p>
      </div>

      <div class="wheel-outer">
        <div class="decoration-ring"></div>
        <div class="wheel-wrapper">
          <div class="wheel" :style="wheelStyle">
            <div 
              v-for="(item, index) in prizes" 
              :key="index" 
              class="prize-item" 
              :style="getItemStyle(index)"
            >
              <div class="prize-content">
                <span class="prize-text">{{ item.name }}</span>
              </div>
            </div>
          </div>
          <div class="pointer-box" @click="startDraw">
            <div class="pointer-arrow"></div>
            <div class="pointer-core">GO!</div>
          </div>
        </div>
      </div>
    </div>

    <van-popup v-model:show="showResult" round class="result-popup">
      <div class="popup-inner">
        <div class="win-icon">{{ isLucky ? '🏆' : '✉️' }}</div>
        
        <h3>{{ isLucky ? '恭喜中奖！' : '感谢参与' }}</h3>
        
        <p class="prize-name" :class="{ 'no-prize': !isLucky }">
          {{ wonPrize?.name }}
        </p>
        
        <van-button block round class="popup-btn" @click="showResult = false">
          {{ isLucky ? '收下奖品' : '好的' }}
        </van-button>
      </div>
    </van-popup>

    <van-popup v-model:show="showRules" round position="bottom" class="rules-popup" :style="{ height: '40%' }">
      <div class="rules-content">
        <h3>活动规则</h3>
        <div class="rules-text">
          <p>1. 必须完成注册表单后方可参与抽奖。</p>
          <p>2. 每个 ID 仅限参与一次活动。</p>
          <p>3. 中奖结果以系统记录为准。</p>
          <p>4. 奖品领取请联系现场工作人员。</p>
        </div>
        <van-button block plain round type="primary" @click="showRules = false">我知道了</van-button>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import { showFailToast } from 'vant'

const route = useRoute()
const submissionId = route.query.id 

const prizes = [
  { name: 'iPhone 15' },
  { name: 'iPad Mini' },
  { name: 'Coffee Cup' },
  { name: 'Coupon $5' },
  { name: 'Thank You' },
]

const rotation = ref(0)
const isSpinning = ref(false)
const showResult = ref(false)
const showRules = ref(false)
const wonPrize = ref(null)

// 【新增逻辑】判断是否中奖
const isLucky = computed(() => {
  if (!wonPrize.value) return false
  // 这里的 'Thank You' 必须与 prizes 数组中的名称完全一致
  return wonPrize.value.name !== 'Thank You'
})

const wheelStyle = computed(() => ({
  transform: `rotate(${rotation.value}deg)`,
  transition: isSpinning.value ? 'transform 4s cubic-bezier(0.15, 0, 0.15, 1)' : 'none'
}))

const getItemStyle = (index) => {
  const angle = 360 / prizes.length
  return { 
    transform: `rotate(${index * angle}deg) skewY(${-90 + angle}deg)`,
    background: index % 2 === 0 ? '#ffffff' : '#f0fdfa'
  }
}

const startDraw = async () => {
  if (isSpinning.value) return
  if (!submissionId) {
    showFailToast('非法访问：缺少ID')
    return
  }

  try {
    const res = await axios.post('http://localhost:3001/api/draw', { id: submissionId })

    if (res.data && res.data.success) {
      const targetIndex = res.data.prizeIndex 
      const prizeAngle = 360 / prizes.length
      
      isSpinning.value = true
      const extraRotate = 360 * 5 
      const stopAngle = 360 - (targetIndex * prizeAngle)
      rotation.value += extraRotate + stopAngle
      
      setTimeout(() => {
        isSpinning.value = false
        wonPrize.value = { name: res.data.prizeName }
        showResult.value = true
      }, 4000)
    } else {
      showFailToast(res.data.message || '抽奖失败')
    }
  } catch (error) {
    showFailToast('网络异常')
  }
}
</script>

<style scoped>
.draw-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f0fdfa 0%, #eff6ff 100%);
  position: relative;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.custom-nav {
  background: transparent !important;
}

.rules-btn {
  position: absolute;
  right: 0;
  top: 80px;
  background: rgba(80, 167, 242, 0.1);
  color: #50a7f2;
  padding: 8px 15px;
  border-radius: 20px 0 0 20px;
  font-size: 13px;
  border: 1px solid rgba(80, 167, 242, 0.2);
  border-right: none;
  z-index: 10;
}

.draw-main {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 40px;
}

.brand-info {
  text-align: center;
  margin-bottom: 30px;
}

.title {
  font-size: 1.8rem;
  letter-spacing: 3px;
  color: #2c3e50;
  margin: 0;
}

.subtitle {
  font-size: 0.9rem;
  color: #94a3b8;
  margin-top: 10px;
}

.wheel-outer {
  position: relative;
  padding: 15px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 10px 40px rgba(0,0,0,0.05);
}

.decoration-ring {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  border: 2px dashed #86e3ce;
  border-radius: 50%;
  animation: rotate 20s linear infinite;
}

@keyframes rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

.wheel-wrapper {
  position: relative;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  overflow: hidden;
  border: 6px solid #f8fafc;
}

.wheel {
  width: 100%;
  height: 100%;
  position: relative;
}

.prize-item {
  position: absolute;
  left: 50%;
  width: 50%;
  height: 50%;
  transform-origin: 0% 100%;
  border-left: 1px solid #e2e8f0;
}

.prize-content {
  transform: skewY(55deg) rotate(35deg); 
  padding-top: 45px;
  padding-left: 20px;
}

.prize-text {
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
  writing-mode: vertical-rl;
}

.pointer-box {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  z-index: 100;
}

.pointer-arrow {
  width: 0; height: 0;
  border-left: 15px solid transparent;
  border-right: 15px solid transparent;
  border-bottom: 30px solid #50a7f2;
  position: absolute;
  top: -42px; left: 50%;
  transform: translateX(-50%);
}

.pointer-core {
  width: 70px; height: 70px;
  background: linear-gradient(135deg, #86e3ce 0%, #50a7f2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center; justify-content: center;
  font-weight: 800;
  box-shadow: 0 4px 15px rgba(80, 167, 242, 0.4);
  border: 4px solid white;
}

/* 结果弹窗样式优化 */
.result-popup {
  width: 85%;
  max-width: 340px;
}

.popup-inner {
  padding: 40px 24px;
  text-align: center;
}

.win-icon { font-size: 60px; margin-bottom: 10px; }

.prize-name {
  font-size: 1.6rem;
  font-weight: bold;
  color: #50a7f2;
  margin: 15px 0 30px;
}

/* 没中奖时的样式 */
.prize-name.no-prize {
  color: #94a3b8;
  font-size: 1.3rem;
}

.popup-btn {
  background: linear-gradient(to right, #86e3ce, #50a7f2) !important;
  border: none !important;
  height: 48px;
  font-size: 1rem;
}

.rules-content {
  padding: 30px 25px;
}

.rules-text {
  margin: 20px 0 30px;
  font-size: 14px;
  color: #64748b;
  line-height: 2;
}
</style>