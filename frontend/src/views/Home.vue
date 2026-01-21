<template>
  <div class="home-page">
    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span>首页</span>
        </div>
      </template>
      <h2>欢迎来到角色扮演AI对话平台</h2>
      <p>这是一个功能完整的 Web 应用框架。</p>
      <el-button type="primary" @click="$router.push('/login')">开始体验</el-button>
    </el-card>
  </div>
</template>

<script setup>
// 
</script>

<style scoped>
.home-page {
  padding: 20px;
}

.box-card {
  max-width: 600px;
  margin: 0 auto;
}

h2 {
  margin: 0 0 10px 0;
}

p {
  color: #606266;
  margin-bottom: 20px;
}
</style>
