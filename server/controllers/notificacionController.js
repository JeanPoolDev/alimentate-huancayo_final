const { Notificacion } = require('../models');

exports.misNotificaciones = async (req, res) => {
  try {
    const notificaciones = await Notificacion.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']],
    });
    res.json({ notificaciones });
  } catch (err) {
    res.status(500).json({ error: 'Error al listar notificaciones', details: err.message });
  }
};

exports.marcarLeida = async (req, res) => {
  try {
    const notificacion = await Notificacion.findByPk(req.params.id);
    if (!notificacion) return res.status(404).json({ error: 'Notificación no encontrada' });
    if (notificacion.user_id !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permisos sobre esta notificación' });
    }

    notificacion.leida = true;
    await notificacion.save();
    res.json({ notificacion });
  } catch (err) {
    res.status(500).json({ error: 'Error al marcar la notificación', details: err.message });
  }
};
