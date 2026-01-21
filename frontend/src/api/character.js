import api from './index'

export const characterApi = {
  getCharacters: () => api.get('/characters'),
  getCharacterById: (id) => api.get(`/characters/${id}`),
  createCharacter: (data) => api.post('/characters', data),
  updateCharacter: (id, data) => api.put(`/characters/${id}`, data),
  deleteCharacter: (id) => api.delete(`/characters/${id}`),
}
