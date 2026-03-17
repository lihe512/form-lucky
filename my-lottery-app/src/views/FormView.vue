
<template>
  <div class="page-wrapper">
    <div class="brand-header">
      <div class="logo-box">
        <img src="../assets/logo.png" alt="Logo" class="main-logo" />
      </div>
      <h1 class="brand-name">MetaNovas AI</h1>
      <p class="brand-tagline">Innovation & Future Intelligence</p>
    </div>

    <div class="content-container">
      <div class="card-glass">
        <div class="card-title">
          <h2>用户信息填写</h2>
          <div class="title-bar"></div>
        </div>

        <van-form @submit="onSubmit">
          <div class="form-row">
            <van-field
              v-model="form.lastName"
              label="姓氏"
              placeholder="Last Name"
              :rules="fieldRules"
            />
            <van-field
              v-model="form.firstName"
              label="名字"
              placeholder="First Name"
              :rules="fieldRules"
            />
          </div>

          <van-field
            v-model="form.email"
            label="邮箱"
            type="email"
            placeholder="example@mail.com"
            :rules="fieldRules"
          />
          
          <van-field
            v-model="form.phone"
            label="电话"
            type="tel"
            placeholder="Phone Number"
            :rules="fieldRules"
          />

          <div class="form-row">
            <van-field
              v-model="form.company"
              label="公司"
              placeholder="Company"
              :rules="fieldRules"
            />
            <van-field
              v-model="form.jobTitle"
              label="职位"
              placeholder="Job Title"
              :rules="fieldRules"
            />
          </div>

          <div class="action-area">
            <van-button round block native-type="submit" class="gradient-btn">
              即刻开启
            </van-button>
          </div>
        </van-form>
      </div>
      <p class="bottom-tips">© 2026 MetaNovas AI. Empowering Innovation.</p>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()

// 规则抽离，解决模板类型推断报错
const fieldRules = [{ required: true, message: '请填写' }]

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  jobTitle: ''
})

const onSubmit = async () => {
  try {
    // 建议：如果后端还没写好，可以先 console.log(form) 测试样式
    const res = await axios.post('http://localhost:3001/api/submit', form)
    if (res.data && res.data.success) {
      router.push({ path: '/draw', query: { id: res.data.id } })
    }
  } catch (error) {
    alert('提交失败，请检查后端服务是否启动')
  }
}
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  /* 使用 Logo 同款配色的淡色渐变背景 */
  background: linear-gradient(135deg, #f0fdfa 0%, #eff6ff 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  box-sizing: border-box;
}

.brand-header {
  text-align: center;
  margin-bottom: 30px;
}

.main-logo {
  height: 80px;
  width: auto;
  margin-bottom: 10px;
}

.brand-name {
  font-size: 1.8rem;
  color: #2c3e50;
  letter-spacing: 2px;
  margin: 0;
}

.brand-tagline {
  font-size: 0.8rem;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.content-container {
  width: 100%;
  max-width: 500px;
}

.card-glass {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 30px 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
}

.card-title {
  margin-bottom: 25px;
}

.card-title h2 {
  font-size: 1.2rem;
  margin: 0;
  color: #1e293b;
}

.title-bar {
  width: 40px;
  height: 4px;
  background: linear-gradient(to right, #86e3ce, #50a7f2);
  margin-top: 8px;
  border-radius: 2px;
}

/* 强制修改 Vant 组件样式以适配科技感 */
:deep(.van-cell) {
  background: transparent;
  padding: 15px 0;
}

.gradient-btn {
  margin-top: 20px;
  height: 50px;
  border: none !important;
  /* 关键：使用你 Logo 的绿蓝渐变色 */
  background: linear-gradient(to right, #86e3ce, #50a7f2) !important;
  font-weight: bold;
  font-size: 1rem;
}

.bottom-tips {
  text-align: center;
  font-size: 0.7rem;
  color: #94a3b8;
  margin-top: 20px;
}

/* 适配桌面端排版 */
@media (min-width: 768px) {
  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 15px;
  }
}
</style>