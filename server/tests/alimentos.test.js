const request = require('supertest');
const app = require('../app');
const { registrarUsuario, crearCategoria } = require('./helpers');

describe('Alimentos', () => {
  let donante, otroDonante, receptor, categoria, alimentoId;

  beforeAll(async () => {
    donante = await registrarUsuario('donante');
    otroDonante = await registrarUsuario('donante');
    receptor = await registrarUsuario('receptor');
    categoria = await crearCategoria();
  });

  const alimentoValido = () => ({
    nombre: 'Pan del día',
    categoria_id: categoria.id,
    cantidad: 10,
    unidad_medida: 'unidades',
    fecha_vencimiento: '2099-12-31',
  });

  test('7. POST /api/alimentos con datos válidos (donante) → 201 Created', async () => {
    const res = await request(app)
      .post('/api/alimentos')
      .set('Authorization', `Bearer ${donante.token}`)
      .send(alimentoValido());
    expect(res.status).toBe(201);
    alimentoId = res.body.alimento.id;
  });

  test('8. POST /api/alimentos con fecha vencimiento pasada → 400 Validation error', async () => {
    const res = await request(app)
      .post('/api/alimentos')
      .set('Authorization', `Bearer ${donante.token}`)
      .send({ ...alimentoValido(), fecha_vencimiento: '2000-01-01' });
    expect(res.status).toBe(400);
  });

  test('9. POST /api/alimentos sin auth → 401 Unauthorized', async () => {
    const res = await request(app).post('/api/alimentos').send(alimentoValido());
    expect(res.status).toBe(401);
  });

  test('10. POST /api/alimentos como receptor → 403 Forbidden', async () => {
    const res = await request(app)
      .post('/api/alimentos')
      .set('Authorization', `Bearer ${receptor.token}`)
      .send(alimentoValido());
    expect(res.status).toBe(403);
  });

  test('11. PUT /api/alimentos/:id como dueño → 200 Updated', async () => {
    const res = await request(app)
      .put(`/api/alimentos/${alimentoId}`)
      .set('Authorization', `Bearer ${donante.token}`)
      .send({ nombre: 'Pan del día (actualizado)' });
    expect(res.status).toBe(200);
    expect(res.body.alimento.nombre).toBe('Pan del día (actualizado)');
  });

  test('12. PUT /api/alimentos/:id como otro donante → 403 Forbidden', async () => {
    const res = await request(app)
      .put(`/api/alimentos/${alimentoId}`)
      .set('Authorization', `Bearer ${otroDonante.token}`)
      .send({ nombre: 'Intento ajeno' });
    expect(res.status).toBe(403);
  });

  test('13. DELETE /api/alimentos/:id como admin → 200 Deleted', async () => {
    const admin = await registrarUsuario('admin');
    const res = await request(app)
      .delete(`/api/alimentos/${alimentoId}`)
      .set('Authorization', `Bearer ${admin.token}`);
    expect(res.status).toBe(200);
  });

  test('20. Upload imagen > 2MB → 400 File too large', async () => {
    const buffer = Buffer.alloc(2 * 1024 * 1024 + 1);
    const res = await request(app)
      .post('/api/alimentos')
      .set('Authorization', `Bearer ${donante.token}`)
      .field('nombre', 'Con foto grande')
      .field('categoria_id', String(categoria.id))
      .field('cantidad', '5')
      .field('unidad_medida', 'kg')
      .field('fecha_vencimiento', '2099-12-31')
      .attach('foto', buffer, { filename: 'grande.jpg', contentType: 'image/jpeg' });
    expect(res.status).toBe(400);
  });
});
