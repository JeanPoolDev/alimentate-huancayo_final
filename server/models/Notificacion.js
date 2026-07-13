const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Notificacion = sequelize.define(
  'Notificacion',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    tipo: { type: DataTypes.STRING(50), allowNull: false },
    mensaje: { type: DataTypes.TEXT, allowNull: false },
    leida: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    referencia_id: { type: DataTypes.INTEGER, allowNull: true },
  },
  {
    tableName: 'notificaciones',
    underscored: true,
  }
);

module.exports = Notificacion;
