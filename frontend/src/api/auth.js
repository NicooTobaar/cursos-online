import { api } from './client';

export const authApi = {
  login: (username, password) =>
    api.post('/auth/login', { username, password }, { auth: false }),

  register: (username, password, email, rol) =>
    api.post('/auth/register', { username, password, email, rol }, { auth: false }),

  me: () => api.get('/api/me'),
};
