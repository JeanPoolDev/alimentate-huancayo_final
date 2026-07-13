import api from './api';

export const crear = (data) => api.post('/solicitudes', data).then((res) => res.data);
export const misSolicitudes = () => api.get('/solicitudes/mis').then((res) => res.data);
export const recibidas = () => api.get('/solicitudes/recibidas').then((res) => res.data);
export const aprobar = (id) => api.put(`/solicitudes/${id}/aprobar`).then((res) => res.data);
export const rechazar = (id) => api.put(`/solicitudes/${id}/rechazar`).then((res) => res.data);
export const confirmar = (id, notas_entrega) =>
  api.put(`/solicitudes/${id}/confirmar`, { notas_entrega }).then((res) => res.data);
export const cancelar = (id) => api.put(`/solicitudes/${id}/cancelar`).then((res) => res.data);
