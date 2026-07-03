import { api } from './client';

export const instructoresApi = {
  listar: () => api.get('/api/instructores'),
  buscarPorId: (id) => api.get(`/api/instructores/${id}`),
  crear: (instructor) => api.post('/api/instructores', instructor),
  editar: (id, instructor) => api.put(`/api/instructores/${id}`, instructor),
  eliminar: (id) => api.delete(`/api/instructores/${id}`),
};
