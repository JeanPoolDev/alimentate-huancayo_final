'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('users', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: Sequelize.STRING(255), allowNull: false },
      email: { type: Sequelize.STRING(255), allowNull: false, unique: true },
      password: { type: Sequelize.STRING(255), allowNull: false },
      role: {
        type: Sequelize.ENUM('admin', 'donante', 'receptor'),
        allowNull: false,
        defaultValue: 'donante',
      },
      telefono: { type: Sequelize.STRING(20), allowNull: true },
      direccion: { type: Sequelize.TEXT, allowNull: true },
      organizacion: { type: Sequelize.STRING(255), allowNull: true },
      tipo_organizacion: {
        type: Sequelize.ENUM(
          'mercado',
          'restaurante',
          'supermercado',
          'panaderia',
          'comedor_popular',
          'albergue',
          'ong',
          'otro'
        ),
        allowNull: true,
      },
      created_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.NOW },
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('users');
  },
};
