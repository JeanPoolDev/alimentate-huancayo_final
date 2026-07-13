'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('alimentos', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      categoria_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'categorias', key: 'id' },
        onDelete: 'RESTRICT',
      },
      nombre: { type: Sequelize.STRING(255), allowNull: false },
      descripcion: { type: Sequelize.TEXT, allowNull: true },
      cantidad: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      unidad_medida: {
        type: Sequelize.ENUM('kg', 'unidades', 'litros', 'porciones', 'cajas'),
        allowNull: false,
      },
      fecha_vencimiento: { type: Sequelize.DATEONLY, allowNull: false },
      foto: { type: Sequelize.STRING(255), allowNull: true },
      estado: {
        type: Sequelize.ENUM('disponible', 'reservado', 'entregado', 'vencido'),
        allowNull: false,
        defaultValue: 'disponible',
      },
      condiciones: { type: Sequelize.TEXT, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('alimentos');
  },
};
