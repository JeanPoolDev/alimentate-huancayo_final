import api from './api';

export const listar = (params) => api.get('/alimentos', { params }).then((res) => res.data);
export const misAlimentos = () => api.get('/alimentos/mis').then((res) => res.data);
export const obtener = (id) => api.get(`/alimentos/${id}`).then((res) => res.data);

const toFormData = (data) => {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null) formData.append(key, value);
  });
  return formData;
};

export const crear = (data) =>
  api
    .post('/alimentos', toFormData(data), {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((res) => res.data);

export const actualizar = (id, data) =>
  api
    .put(`/alimentos/${id}`, toFormData(data), {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((res) => res.data);

export const eliminar = (id) => api.delete(`/alimentos/${id}`).then((res) => res.data);

export const listarCategorias = () => api.get('/categorias').then((res) => res.data);
