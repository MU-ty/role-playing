<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-header">
        <h1>🎭 角色扮演AI对话平台</h1>
        <p>登录账户</p>
      </div>
      <el-form ref="formRef" :model="form" @submit.prevent="handleLogin" size="large">
        <el-form-item>
          <el-input v-model="form.username" placeholder="用户名" clearable>
            <template #prefix>
              <el-icon><User /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.password" type="password" placeholder="密码" clearable @keyup.enter="handleLogin">
            <template #prefix>
              <el-icon><Lock /></el-icon>
            </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" style="width: 100%" :loading="loading" @click="handleLogin" size="large">
            登录
          </el-button>
        </el-form-item>
      </el-form>
      <div class="auth-link">
        还没有账号？<el-link type="primary" @click="goToRegister">立即注册</el-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import api from '../api/index'
import { useUserStore } from '../stores/user'

const router = useRouter()
const userStore = useUserStore()
const formRef = ref(null)
const loading = ref(false)

const form = ref({
  username: '',
  password: '',
})

const handleLogin = async () => {
  if (!form.value.username || !form.value.password) {
    ElMessage.error('请输入用户名和密码')
    return
  }

  loading.value = true
  try {
    const response = await api.post('/auth/login', {
      username: form.value.username,
      password: form.value.password,
    })

    const { token, user } = response
    localStorage.setItem('user', JSON.stringify(user))
    
    userStore.setUser(user)
    userStore.setToken(token)
    
    ElMessage.success('登录成功')
    router.push('/chat')
  } catch (error) {
    ElMessage.error(error.response?.data?.message || '登录失败')
  } finally {
    loading.value = false
  }
}

const goToRegister = () => {
  router.push('/register')
}
</script>

<style scoped>
.login-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: #f0f2f5;
}

.login-container {
  width: 100%;
  max-width: 400px;
  padding: 40px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h1 {
  font-size: 24px;
  margin: 0 0 10px 0;
  color: #333;
}

.login-header p {
  color: #999;
  margin: 0;
  font-size: 14px;
}

.auth-link {
  text-align: center;
  font-size: 14px;
  color: #666;
  margin-top: 20px;
}
</style>
