const request = require('supertest');
const app = require('../app');
const { registrarUsuario } = require('./helpers');

describe('Admin', () => {
  test('18. GET /api/admin/dashboard como admin → 200 + estadísticas', async () => {
    const admin = await registrarUsuario('admin');
    const res = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${admin.token}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('totalAlimentos');
  });

  test('19. GET /api/admin/dashboard como donante → 403 Forbidden', async () => {
    const donante = await registrarUsuario('donante');
    const res = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${donante.token}`);
    expect(res.status).toBe(403);
  });
});
