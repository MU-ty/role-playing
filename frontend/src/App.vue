<template>
  <div id="app" class="app-container">
    <el-container>
      <el-header height="60px" class="app-header">
        <div class="header-content">
          <h1>🎭 角色扮演AI对话平台</h1>
          <div class="header-right">
            <span v-if="userStore.user" class="username">{{ userStore.user.username }}</span>
            <el-button v-if="userStore.user" type="text" @click="handleLogout">退出登录</el-button>
          </div>
        </div>
      </el-header>
      <el-main class="app-main">
        <router-view></router-view>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const handleLogout = () => {
  userStore.logout()
  ElMessage.success('已退出登录')
  router.push('/login')
}

// 检查是否已登录，未登录重定向到登录页
if (!userStore.token && router.currentRoute.value.path !== '/login' && router.currentRoute.value.path !== '/register') {
  router.push('/login')
}
</script>

<style scoped>
.app-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #1e90ff 0%, #00bfff 100%);
  color: white;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 0 20px;
}

.header-content h1 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.username {
  font-size: 14px;
  font-weight: 500;
}

.app-main {
  flex: 1;
  overflow-y: auto;
}

</style>
