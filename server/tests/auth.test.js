const request = require('supertest');
const app = require('../app');

describe('Auth', () => {
  test('1. POST /api/auth/register con datos válidos (donante) → 201 + token JWT', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Mercado Central',
      email: 'donante1@test.com',
      password: '123456',
      role: 'donante',
    });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  test('2. POST /api/auth/register con datos válidos (receptor) → 201 + token JWT', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Comedor Popular',
      email: 'receptor1@test.com',
      password: '123456',
      role: 'receptor',
    });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  test('3. POST /api/auth/register con email duplicado → 409 Conflict', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Otro',
      email: 'donante1@test.com',
      password: '123456',
      role: 'donante',
    });
    expect(res.status).toBe(409);
  });

  test('4. POST /api/auth/login con credenciales correctas → 200 + token JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'donante1@test.com', password: '123456' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test('5. POST /api/auth/login con contraseña incorrecta → 401 Unauthorized', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'donante1@test.com', password: 'incorrecta' });
    expect(res.status).toBe(401);
  });

  test('6. GET /api/auth/me sin token → 401 Unauthorized', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
  });
});
