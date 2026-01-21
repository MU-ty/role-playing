<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import api from '../api/index'

const characters = ref([])
const currentCharacter = ref(null)
const conversations = ref([])
const currentConversation = ref(null)
const messages = ref([])
const newMessage = ref('')
const loading = ref(false)
const messageListRef = ref(null)

const fetchCharacters = async () => {
  try {
    const response = await api.get('/characters')
    characters.value = response
  } catch (error) {
    ElMessage.error('获取角色列表失败')
  }
}

const selectCharacter = async (character) => {
  currentCharacter.value = character
  loading.value = true
  try {
    // 查找是否已有对话
    const response = await api.get('/conversations')
    const existing = response.find(c => {
      const charId = typeof c.characterId === 'object' ? c.characterId._id : c.characterId
      return charId === character._id
    })
    
    if (existing) {
      currentConversation.value = existing
    } else {
      // 创建新对话
      const newConv = await api.post('/conversations', { characterId: character._id })
      currentConversation.value = newConv
    }
    
    await fetchMessages()
  } catch (error) {
    console.error(error)
    ElMessage.error('切换角色失败')
  } finally {
    loading.value = false
  }
}

const fetchMessages = async () => {
  if (!currentConversation.value) return
  try {
    const response = await api.get(`/messages/${currentConversation.value._id}`)
    messages.value = response
    scrollToBottom()
  } catch (error) {
    ElMessage.error('获取聊天记录失败')
  }
}

const sendMessage = async () => {
  if (!newMessage.value.trim() || !currentConversation.value) return
  
  const content = newMessage.value
  newMessage.value = ''
  
  try {
    const response = await api.post('/messages', {
      conversationId: currentConversation.value._id,
      content,
    })
    messages.value.push(response)
    scrollToBottom()
    
    // 模拟AI回复 (实际项目中应由后端触发AI接口)
    setTimeout(async () => {
      try {
        const aiResponse = await api.post('/messages', {
          conversationId: currentConversation.value._id,
          content: `你好，我是${currentCharacter.value.name}。我已经收到了你的消息："${content}"`,
          role: 'ai'
        })
        messages.value.push(aiResponse)
        scrollToBottom()
      } catch (err) {}
    }, 1000)

  } catch (error) {
    ElMessage.error('消息发送失败')
  }
}

const scrollToBottom = async () => {
  await nextTick()
  if (messageListRef.value) {
    messageListRef.value.scrollTop = messageListRef.value.scrollHeight
  }
}

onMounted(() => {
  fetchCharacters()
})
</script>

<template>
  <div class="chat-page">
    <el-container class="chat-layout">
      <el-aside width="280px" class="aside-panel">
        <div class="character-list">
          <div class="list-header">
            <h3>🎭 AI角色</h3>
          </div>
          <div v-if="characters.length === 0" class="empty-state">
            暂无可用角色
          </div>
          <div 
            v-for="char in characters" 
            :key="char._id" 
            class="character-item"
            :class="{ active: currentCharacter?._id === char._id }"
            @click="selectCharacter(char)"
          >
            <div class="char-avatar">{{ char.name.charAt(0) }}</div>
            <div class="char-info">
              <div class="char-name">{{ char.name }}</div>
              <div class="char-title">{{ char.title || '助手' }}</div>
            </div>
          </div>
        </div>
      </el-aside>
      
      <el-main class="main-panel">
        <div v-if="currentCharacter" class="chat-container">
          <div class="chat-header">
            <div class="header-info">
              <h2>{{ currentCharacter.name }}</h2>
              <span class="status-dot"></span>
              <span class="status-text">在线</span>
            </div>
            <p class="description">{{ currentCharacter.description }}</p>
          </div>
          
          <div class="message-list" ref="messageListRef">
            <div 
              v-for="msg in messages" 
              :key="msg._id" 
              class="message-item"
              :class="msg.role === 'user' ? 'user' : 'ai'"
            >
              <div class="message-bubble">
                {{ msg.content }}
              </div>
            </div>
          </div>
          
          <div class="input-area">
            <el-input 
              v-model="newMessage" 
              type="textarea" 
              :rows="2" 
              placeholder="输入消息，开启精彩剧情... (Ctrl+Enter 发送)" 
              @keyup.enter.ctrl="sendMessage"
              resize="none"
            />
            <el-button type="primary" :disabled="!newMessage" @click="sendMessage">发送</el-button>
          </div>
        </div>
        
        <div v-else class="welcome-container">
          <div class="welcome-content">
            <div class="welcome-icon">💬</div>
            <h2>开始你的奇趣对话</h2>
            <p>从左侧列表中选择一个AI角色，探索无限可能</p>
          </div>
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<style scoped>
.chat-page {
  height: 100vh;
  background-color: #f0f2f5;
}

.chat-layout {
  height: 100%;
}

.aside-panel {
  background: white;
  border-right: 1px solid #dcdfe6;
  display: flex;
  flex-direction: column;
}

.list-header {
  padding: 24px 20px;
  border-bottom: 1px solid #f2f6fc;
}

.list-header h3 {
  margin: 0;
  font-size: 18px;
  color: #303133;
}

.character-item {
  display: flex;
  padding: 16px 20px;
  cursor: pointer;
  transition: all 0.2s;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid #fafafa;
}

.character-item:hover {
  background-color: #f5f7fa;
}

.character-item.active {
  background-color: #ecf5ff;
}

.char-avatar {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, #409eff 0%, #79bbff 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 18px;
  box-shadow: 0 2px 6px rgba(64, 158, 255, 0.2);
}

.char-info {
  flex: 1;
}

.char-name {
  font-weight: 600;
  color: #303133;
  margin-bottom: 4px;
}

.char-title {
  font-size: 12px;
  color: #909399;
}

.main-panel {
  padding: 0;
  background-color: #f5f7fa;
}

.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.chat-header {
  padding: 16px 30px;
  background: white;
  border-bottom: 1px solid #e4e7ed;
}

.header-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.header-info h2 {
  margin: 0;
  font-size: 18px;
  color: #303133;
}

.status-dot {
  width: 8px;
  height: 8px;
  background-color: #67c23a;
  border-radius: 50%;
}

.status-text {
  font-size: 12px;
  color: #67c23a;
}

.description {
  margin: 4px 0 0;
  font-size: 13px;
  color: #909399;
}

.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 24px 30px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message-item {
  display: flex;
  width: 100%;
}

.message-bubble {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.6;
  word-wrap: break-word;
}

.message-item.user {
  justify-content: flex-end;
}

.message-item.user .message-bubble {
  background-color: #409eff;
  color: white;
  border-bottom-right-radius: 2px;
}

.message-item.ai {
  justify-content: flex-start;
}

.message-item.ai .message-bubble {
  background-color: white;
  color: #303133;
  border-bottom-left-radius: 2px;
  box-shadow: 0 2px 12px 0 rgba(0,0,0,0.05);
}

.input-area {
  padding: 20px 30px;
  background: white;
  border-top: 1px solid #e4e7ed;
  display: flex;
  gap: 16px;
  align-items: flex-end;
}

.input-area :deep(.el-textarea__inner) {
  padding: 10px 15px;
  border-radius: 8px;
}

.welcome-container {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.welcome-content {
  text-align: center;
}

.welcome-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.welcome-content h2 {
  color: #303133;
  margin-bottom: 12px;
}

.welcome-content p {
  color: #909399;
}

.empty-state {
  padding: 40px;
  text-align: center;
  color: #909399;
}
</style>
