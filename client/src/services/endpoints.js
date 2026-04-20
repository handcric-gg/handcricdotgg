import api from './api.js';

export const authApi = {
  me: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};

export const roomApi = {
  create: () => api.post('/rooms/create'),
  join: (code) => api.post('/rooms/join', { code }),
};
