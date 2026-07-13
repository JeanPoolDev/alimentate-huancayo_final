const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

const User = sequelize.define(
  'User',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(255), allowNull: false },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    password: { type: DataTypes.STRING(255), allowNull: false },
    role: {
      type: DataTypes.ENUM('admin', 'donante', 'receptor'),
      allowNull: false,
      defaultValue: 'donante',
    },
    telefono: { type: DataTypes.STRING(20), allowNull: true },
    direccion: { type: DataTypes.TEXT, allowNull: true },
    organizacion: { type: DataTypes.STRING(255), allowNull: true },
    tipo_organizacion: {
      type: DataTypes.ENUM(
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
  },
  {
    tableName: 'users',
    underscored: true,
    defaultScope: {
      attributes: { exclude: ['password'] },
    },
    scopes: {
      withPassword: { attributes: {} },
    },
    hooks: {
      beforeCreate: async (user) => {
        user.password = await bcrypt.hash(user.password, 10);
      },
      beforeUpdate: async (user) => {
        if (user.changed('password')) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      },
    },
  }
);

User.prototype.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

module.exports = User;
