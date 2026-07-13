const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Alimento = sequelize.define(
  'Alimento',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    categoria_id: { type: DataTypes.INTEGER, allowNull: false },
    nombre: { type: DataTypes.STRING(255), allowNull: false },
    descripcion: { type: DataTypes.TEXT, allowNull: true },
    cantidad: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    unidad_medida: {
      type: DataTypes.ENUM('kg', 'unidades', 'litros', 'porciones', 'cajas'),
      allowNull: false,
    },
    fecha_vencimiento: { type: DataTypes.DATEONLY, allowNull: false },
    foto: { type: DataTypes.STRING(255), allowNull: true },
    estado: {
      type: DataTypes.ENUM('disponible', 'reservado', 'entregado', 'vencido'),
      allowNull: false,
      defaultValue: 'disponible',
    },
    condiciones: { type: DataTypes.TEXT, allowNull: true },
  },
  {
    tableName: 'alimentos',
    underscored: true,
  }
);

module.exports = Alimento;
