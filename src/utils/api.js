export const API_BASE_URL = 'http://localhost:5000/api'

export const galleryAPI = {
  GET_ALL: `${API_BASE_URL}/gallery`,
  ADD: `${API_BASE_URL}/gallery`,
  UPDATE: (id) => `${API_BASE_URL}/gallery/${id}`,
  DELETE: (id) => `${API_BASE_URL}/gallery/${id}`
}
