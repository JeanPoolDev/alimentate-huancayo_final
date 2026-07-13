const sequelize = require('../config/database');
const User = require('./User');
const Alimento = require('./Alimento');
const Categoria = require('./Categoria');
const Solicitud = require('./Solicitud');
const Notificacion = require('./Notificacion');

// User
User.hasMany(Alimento, { foreignKey: 'user_id', as: 'alimentos' });
User.hasMany(Solicitud, { foreignKey: 'receptor_id', as: 'solicitudes' });
User.hasMany(Notificacion, { foreignKey: 'user_id', as: 'notificaciones' });

// Alimento
Alimento.belongsTo(User, { foreignKey: 'user_id', as: 'donante' });
Alimento.belongsTo(Categoria, { foreignKey: 'categoria_id', as: 'categoria' });
Alimento.hasMany(Solicitud, { foreignKey: 'alimento_id', as: 'solicitudes' });

// Solicitud
Solicitud.belongsTo(Alimento, { foreignKey: 'alimento_id', as: 'alimento' });
Solicitud.belongsTo(User, { foreignKey: 'receptor_id', as: 'receptor' });

// Categoria
Categoria.hasMany(Alimento, { foreignKey: 'categoria_id', as: 'alimentos' });

// Notificacion
Notificacion.belongsTo(User, { foreignKey: 'user_id', as: 'usuario' });

module.exports = {
  sequelize,
  User,
  Alimento,
  Categoria,
  Solicitud,
  Notificacion,
};
