const request = require('supertest');
const app = require('../app');
const { Categoria } = require('../models');

let contador = 0;

const registrarUsuario = async (role) => {
  contador += 1;
  const email = `${role}${contador}@test.com`;
  const res = await request(app).post('/api/auth/register').send({
    name: `Usuario ${role} ${contador}`,
    email,
    password: '123456',
    role,
  });
  return { token: res.body.token, user: res.body.user };
};

const crearCategoria = async () => {
  const categoria = await Categoria.create({ nombre: `Categoria ${Date.now()}-${Math.random()}` });
  return categoria;
};

module.exports = { registrarUsuario, crearCategoria };
