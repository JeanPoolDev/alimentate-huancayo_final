const { User } = require('../models');

exports.list = async (req, res) => {
  try {
    const usuarios = await User.findAll({ order: [['created_at', 'DESC']] });
    res.json({ usuarios });
  } catch (err) {
    res.status(500).json({ error: 'Error al listar usuarios', details: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const usuario = await User.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ usuario });
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener el usuario', details: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const usuario = await User.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    const campos = ['name', 'role', 'telefono', 'direccion', 'organizacion', 'tipo_organizacion'];
    campos.forEach((campo) => {
      if (req.body[campo] !== undefined) usuario[campo] = req.body[campo];
    });

    await usuario.save();
    res.json({ usuario });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar el usuario', details: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const usuario = await User.findByPk(req.params.id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    await usuario.destroy();
    res.json({ message: 'Usuario eliminado' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar el usuario', details: err.message });
  }
};

exports.updateMe = async (req, res) => {
  try {
    const usuario = await User.findByPk(req.user.id);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });

    const campos = ['name', 'telefono', 'direccion', 'organizacion', 'tipo_organizacion'];
    campos.forEach((campo) => {
      if (req.body[campo] !== undefined) usuario[campo] = req.body[campo];
    });

    await usuario.save();
    res.json({ usuario });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar tu perfil', details: err.message });
  }
};
