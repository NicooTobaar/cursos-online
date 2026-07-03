import { api } from './client';

export const inscripcionesApi = {
  listar: () => api.get('/api/inscripciones'),
  buscarPorId: (id) => api.get(`/api/inscripciones/${id}`),
  inscribirse: (cursoId) => api.post('/api/inscripciones', { cursoId }),
  actualizar: (id, data) => api.put(`/api/inscripciones/${id}`, data),
  eliminar: (id) => api.delete(`/api/inscripciones/${id}`),
};
