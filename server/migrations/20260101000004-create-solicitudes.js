'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('solicitudes', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      alimento_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'alimentos', key: 'id' },
        onDelete: 'CASCADE',
      },
      receptor_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'users', key: 'id' },
        onDelete: 'CASCADE',
      },
      cantidad_solicitada: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
      mensaje: { type: Sequelize.TEXT, allowNull: true },
      estado: {
        type: Sequelize.ENUM('pendiente', 'aprobada', 'rechazada', 'entregada', 'cancelada'),
        allowNull: false,
        defaultValue: 'pendiente',
      },
      fecha_entrega: { type: Sequelize.DATE, allowNull: true },
      notas_entrega: { type: Sequelize.TEXT, allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('solicitudes');
  },
};
