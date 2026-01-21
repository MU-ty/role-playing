<template>
  <div class="characters-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>角色管理</span>
          <el-button type="primary">+ 创建角色</el-button>
        </div>
      </template>
      <el-empty description="暂无角色" />
    </el-card>
  </div>
</template>

<script setup>
//
</script>

<style scoped>
.characters-page {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
