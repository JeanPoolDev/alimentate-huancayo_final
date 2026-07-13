import api from './api';

export const actualizarPerfil = (data) => api.put('/users/me', data).then((res) => res.data);
export const listarUsuarios = () => api.get('/admin/usuarios').then((res) => res.data);
export const obtenerUsuario = (id) => api.get(`/admin/usuarios/${id}`).then((res) => res.data);
export const actualizarUsuario = (id, data) =>
  api.put(`/admin/usuarios/${id}`, data).then((res) => res.data);
export const eliminarUsuario = (id) => api.delete(`/admin/usuarios/${id}`).then((res) => res.data);

export const dashboard = () => api.get('/admin/dashboard').then((res) => res.data);
export const reportes = (params) => api.get('/admin/reportes', { params }).then((res) => res.data);
export const exportarReporteUrl = () => '/api/admin/reportes/export';

export const misNotificaciones = () => api.get('/notificaciones').then((res) => res.data);
export const marcarLeida = (id) => api.put(`/notificaciones/${id}/leer`).then((res) => res.data);
