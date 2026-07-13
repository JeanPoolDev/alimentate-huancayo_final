const { Categoria } = require('../models');

exports.list = async (req, res) => {
  try {
    const categorias = await Categoria.findAll({ order: [['nombre', 'ASC']] });
    res.json({ categorias });
  } catch (err) {
    res.status(500).json({ error: 'Error al listar categorías', details: err.message });
  }
};
