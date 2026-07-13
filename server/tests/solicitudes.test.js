const request = require('supertest');
const app = require('../app');
const { registrarUsuario, crearCategoria } = require('./helpers');

describe('Solicitudes', () => {
  let donante, receptor, categoria, alimentoId, solicitudId;

  beforeAll(async () => {
    donante = await registrarUsuario('donante');
    receptor = await registrarUsuario('receptor');
    categoria = await crearCategoria();

    const resAlimento = await request(app)
      .post('/api/alimentos')
      .set('Authorization', `Bearer ${donante.token}`)
      .send({
        nombre: 'Verduras frescas',
        categoria_id: categoria.id,
        cantidad: 20,
        unidad_medida: 'kg',
        fecha_vencimiento: '2099-12-31',
      });
    alimentoId = resAlimento.body.alimento.id;
  });

  test("14. POST /api/solicitudes como receptor → 201 Created, estado 'pendiente'", async () => {
    const res = await request(app)
      .post('/api/solicitudes')
      .set('Authorization', `Bearer ${receptor.token}`)
      .send({ alimento_id: alimentoId, cantidad_solicitada: 5 });
    expect(res.status).toBe(201);
    expect(res.body.solicitud.estado).toBe('pendiente');
    solicitudId = res.body.solicitud.id;
  });

  test('15. POST /api/solicitudes como donante → 403 Forbidden', async () => {
    const res = await request(app)
      .post('/api/solicitudes')
      .set('Authorization', `Bearer ${donante.token}`)
      .send({ alimento_id: alimentoId, cantidad_solicitada: 5 });
    expect(res.status).toBe(403);
  });

  test('16. PUT /api/solicitudes/:id/aprobar → alimento reservado → 200, estados actualizados', async () => {
    const res = await request(app)
      .put(`/api/solicitudes/${solicitudId}/aprobar`)
      .set('Authorization', `Bearer ${donante.token}`);
    expect(res.status).toBe(200);
    expect(res.body.solicitud.estado).toBe('aprobada');
    expect(res.body.alimento.estado).toBe('reservado');
  });

  test("17. PUT /api/solicitudes/:id/confirmar → entregado → 200, alimento 'entregado'", async () => {
    const res = await request(app)
      .put(`/api/solicitudes/${solicitudId}/confirmar`)
      .set('Authorization', `Bearer ${receptor.token}`);
    expect(res.status).toBe(200);
    expect(res.body.solicitud.estado).toBe('entregada');
    expect(res.body.alimento.estado).toBe('entregado');
  });
});
