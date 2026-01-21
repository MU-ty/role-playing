import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useConversationStore = defineStore('conversation', () => {
  const conversations = ref([])
  const currentConversation = ref(null)
  const messages = ref([])

  const setConversations = (data) => {
    conversations.value = data
  }

  const setCurrentConversation = (conversation) => {
    currentConversation.value = conversation
  }

  const setMessages = (data) => {
    messages.value = data
  }

  const addMessage = (message) => {
    messages.value.push(message)
  }

  return {
    conversations,
    currentConversation,
    messages,
    setConversations,
    setCurrentConversation,
    setMessages,
    addMessage,
  }
})
