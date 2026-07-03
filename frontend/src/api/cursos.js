import { api } from './client';

export const cursosApi = {
  listar: () => api.get('/api/cursos'),
  buscarPorId: (id) => api.get(`/api/cursos/${id}`),
  crear: (curso) => api.post('/api/cursos', curso),
  editar: (id, curso) => api.put(`/api/cursos/${id}`, curso),
  eliminar: (id) => api.delete(`/api/cursos/${id}`),
};
