'use strict';

module.exports = {
  up: async (queryInterface) => {
    const ahora = new Date();
    await queryInterface.bulkInsert('categorias', [
      { nombre: 'Frutas', descripcion: null, created_at: ahora, updated_at: ahora },
      { nombre: 'Verduras', descripcion: null, created_at: ahora, updated_at: ahora },
      { nombre: 'Lácteos', descripcion: null, created_at: ahora, updated_at: ahora },
      { nombre: 'Panadería', descripcion: null, created_at: ahora, updated_at: ahora },
      { nombre: 'Comida preparada', descripcion: null, created_at: ahora, updated_at: ahora },
      { nombre: 'Enlatados', descripcion: null, created_at: ahora, updated_at: ahora },
      { nombre: 'Cereales y granos', descripcion: null, created_at: ahora, updated_at: ahora },
      { nombre: 'Otros', descripcion: null, created_at: ahora, updated_at: ahora },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('categorias', null, {});
  },
};
