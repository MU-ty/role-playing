import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCharacterStore = defineStore('character', () => {
  const characters = ref([])
  const currentCharacter = ref(null)

  const setCharacters = (data) => {
    characters.value = data
  }

  const setCurrentCharacter = (character) => {
    currentCharacter.value = character
  }

  return {
    characters,
    currentCharacter,
    setCharacters,
    setCurrentCharacter,
  }
})
