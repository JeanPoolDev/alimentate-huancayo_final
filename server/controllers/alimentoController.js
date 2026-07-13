const { Op } = require('sequelize');
const { Alimento, Categoria, User } = require('../models');

exports.list = async (req, res) => {
  try {
    const { categoria, estado, q } = req.query;
    const where = {};
    if (categoria) where.categoria_id = categoria;
    if (estado) where.estado = estado;
    if (q) where.nombre = { [Op.like]: `%${q}%` };

    const alimentos = await Alimento.findAll({
      where,
      include: [
        { model: Categoria, as: 'categoria' },
        { model: User, as: 'donante', attributes: { exclude: ['password'] } },
      ],
      order: [['created_at', 'DESC']],
    });
    res.json({ alimentos });
  } catch (err) {
    res.status(500).json({ error: 'Error al listar alimentos', details: err.message });
  }
};

exports.misAlimentos = async (req, res) => {
  try {
    const alimentos = await Alimento.findAll({
      where: { user_id: req.user.id },
      include: [{ model: Categoria, as: 'categoria' }],
      order: [['created_at', 'DESC']],
    });
    res.json({ alimentos });
  } catch (err) {
    res.status(500).json({ error: 'Error al listar tus alimentos', details: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const alimento = await Alimento.findByPk(req.params.id, {
      include: [
        { model: Categoria, as: 'categoria' },
        { model: User, as: 'donante', attributes: { exclude: ['password'] } },
      ],
    });
    if (!alimento) return res.status(404).json({ error: 'Alimento no encontrado' });
    res.json({ alimento });
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener el alimento', details: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { nombre, descripcion, categoria_id, cantidad, unidad_medida, fecha_vencimiento, condiciones } =
      req.body;

    const alimento = await Alimento.create({
      user_id: req.user.id,
      categoria_id,
      nombre,
      descripcion,
      cantidad,
      unidad_medida,
      fecha_vencimiento,
      condiciones,
      foto: req.file ? `/uploads/${req.file.filename}` : null,
    });

    res.status(201).json({ alimento });
  } catch (err) {
    res.status(500).json({ error: 'Error al crear el alimento', details: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const alimento = await Alimento.findByPk(req.params.id);
    if (!alimento) return res.status(404).json({ error: 'Alimento no encontrado' });

    if (req.user.role !== 'admin' && alimento.user_id !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permisos sobre este alimento' });
    }

    const campos = [
      'nombre',
      'descripcion',
      'categoria_id',
      'cantidad',
      'unidad_medida',
      'fecha_vencimiento',
      'condiciones',
      'estado',
    ];
    campos.forEach((campo) => {
      if (req.body[campo] !== undefined) alimento[campo] = req.body[campo];
    });
    if (req.file) alimento.foto = `/uploads/${req.file.filename}`;

    await alimento.save();
    res.json({ alimento });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar el alimento', details: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const alimento = await Alimento.findByPk(req.params.id);
    if (!alimento) return res.status(404).json({ error: 'Alimento no encontrado' });

    if (req.user.role !== 'admin' && alimento.user_id !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permisos sobre este alimento' });
    }

    await alimento.destroy();
    res.json({ message: 'Alimento eliminado' });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar el alimento', details: err.message });
  }
};
