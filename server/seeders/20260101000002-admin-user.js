'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  up: async (queryInterface) => {
    const ahora = new Date();
    const hash = await bcrypt.hash('admin123', 10);
    await queryInterface.bulkInsert('users', [
      {
        name: 'Administrador',
        email: 'admin@alimentate.pe',
        password: hash,
        role: 'admin',
        telefono: null,
        direccion: null,
        organizacion: null,
        tipo_organizacion: null,
        created_at: ahora,
        updated_at: ahora,
      },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('users', { email: 'admin@alimentate.pe' }, {});
  },
};
