import { api } from './client';

export const modulosApi = {
  listarPorCurso: (cursoId) => api.get(`/api/modulos?cursoId=${cursoId}`),
  buscarPorId: (id) => api.get(`/api/modulos/${id}`),
  crear: (modulo) => api.post('/api/modulos', modulo),
  editar: (id, modulo) => api.put(`/api/modulos/${id}`, modulo),
  eliminar: (id) => api.delete(`/api/modulos/${id}`),
};
