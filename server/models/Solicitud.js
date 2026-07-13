const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Solicitud = sequelize.define(
  'Solicitud',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    alimento_id: { type: DataTypes.INTEGER, allowNull: false },
    receptor_id: { type: DataTypes.INTEGER, allowNull: false },
    cantidad_solicitada: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    mensaje: { type: DataTypes.TEXT, allowNull: true },
    estado: {
      type: DataTypes.ENUM('pendiente', 'aprobada', 'rechazada', 'entregada', 'cancelada'),
      allowNull: false,
      defaultValue: 'pendiente',
    },
    fecha_entrega: { type: DataTypes.DATE, allowNull: true },
    notas_entrega: { type: DataTypes.TEXT, allowNull: true },
  },
  {
    tableName: 'solicitudes',
    underscored: true,
  }
);

module.exports = Solicitud;
