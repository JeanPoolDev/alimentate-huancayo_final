const { Solicitud, Alimento, User, Notificacion } = require('../models');

const notificar = async (user_id, tipo, mensaje, referencia_id) => {
  await Notificacion.create({ user_id, tipo, mensaje, referencia_id });
};

exports.create = async (req, res) => {
  try {
    const { alimento_id, cantidad_solicitada, mensaje } = req.body;

    const alimento = await Alimento.findByPk(alimento_id);
    if (!alimento) return res.status(404).json({ error: 'Alimento no encontrado' });
    if (alimento.estado !== 'disponible') {
      return res.status(400).json({ error: 'El alimento no está disponible' });
    }

    const solicitud = await Solicitud.create({
      alimento_id,
      receptor_id: req.user.id,
      cantidad_solicitada,
      mensaje,
    });

    await notificar(
      alimento.user_id,
      'solicitud_recibida',
      `Tienes una nueva solicitud para "${alimento.nombre}"`,
      solicitud.id
    );

    res.status(201).json({ solicitud });
  } catch (err) {
    res.status(500).json({ error: 'Error al crear la solicitud', details: err.message });
  }
};

exports.misSolicitudes = async (req, res) => {
  try {
    const solicitudes = await Solicitud.findAll({
      where: { receptor_id: req.user.id },
      include: [{ model: Alimento, as: 'alimento' }],
      order: [['created_at', 'DESC']],
    });
    res.json({ solicitudes });
  } catch (err) {
    res.status(500).json({ error: 'Error al listar tus solicitudes', details: err.message });
  }
};

exports.recibidas = async (req, res) => {
  try {
    const solicitudes = await Solicitud.findAll({
      include: [
        { model: Alimento, as: 'alimento', where: { user_id: req.user.id } },
        { model: User, as: 'receptor', attributes: { exclude: ['password'] } },
      ],
      order: [['created_at', 'DESC']],
    });
    res.json({ solicitudes });
  } catch (err) {
    res.status(500).json({ error: 'Error al listar solicitudes recibidas', details: err.message });
  }
};

const findConAlimento = async (id) =>
  Solicitud.findByPk(id, { include: [{ model: Alimento, as: 'alimento' }] });

exports.aprobar = async (req, res) => {
  try {
    const solicitud = await findConAlimento(req.params.id);
    if (!solicitud) return res.status(404).json({ error: 'Solicitud no encontrada' });

    const alimento = solicitud.alimento;
    if (req.user.role !== 'admin' && alimento.user_id !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permisos sobre esta solicitud' });
    }
    if (solicitud.estado !== 'pendiente') {
      return res.status(400).json({ error: 'La solicitud ya fue procesada' });
    }

    solicitud.estado = 'aprobada';
    await solicitud.save();

    alimento.estado = 'reservado';
    await alimento.save();

    await notificar(
      solicitud.receptor_id,
      'solicitud_aprobada',
      `Tu solicitud para "${alimento.nombre}" fue aprobada`,
      solicitud.id
    );

    res.json({ solicitud, alimento });
  } catch (err) {
    res.status(500).json({ error: 'Error al aprobar la solicitud', details: err.message });
  }
};

exports.rechazar = async (req, res) => {
  try {
    const solicitud = await findConAlimento(req.params.id);
    if (!solicitud) return res.status(404).json({ error: 'Solicitud no encontrada' });

    const alimento = solicitud.alimento;
    if (req.user.role !== 'admin' && alimento.user_id !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permisos sobre esta solicitud' });
    }
    if (solicitud.estado !== 'pendiente') {
      return res.status(400).json({ error: 'La solicitud ya fue procesada' });
    }

    solicitud.estado = 'rechazada';
    await solicitud.save();

    await notificar(
      solicitud.receptor_id,
      'solicitud_rechazada',
      `Tu solicitud para "${alimento.nombre}" fue rechazada`,
      solicitud.id
    );

    res.json({ solicitud });
  } catch (err) {
    res.status(500).json({ error: 'Error al rechazar la solicitud', details: err.message });
  }
};

exports.confirmar = async (req, res) => {
  try {
    const solicitud = await findConAlimento(req.params.id);
    if (!solicitud) return res.status(404).json({ error: 'Solicitud no encontrada' });

    if (solicitud.receptor_id !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permisos sobre esta solicitud' });
    }
    if (solicitud.estado !== 'aprobada') {
      return res.status(400).json({ error: 'La solicitud debe estar aprobada para confirmarse' });
    }

    solicitud.estado = 'entregada';
    solicitud.fecha_entrega = new Date();
    if (req.body.notas_entrega) solicitud.notas_entrega = req.body.notas_entrega;
    await solicitud.save();

    const alimento = solicitud.alimento;
    alimento.estado = 'entregado';
    await alimento.save();

    await notificar(
      alimento.user_id,
      'solicitud_entregada',
      `Se confirmó la entrega de "${alimento.nombre}"`,
      solicitud.id
    );

    res.json({ solicitud, alimento });
  } catch (err) {
    res.status(500).json({ error: 'Error al confirmar la recepción', details: err.message });
  }
};

exports.cancelar = async (req, res) => {
  try {
    const solicitud = await findConAlimento(req.params.id);
    if (!solicitud) return res.status(404).json({ error: 'Solicitud no encontrada' });

    if (solicitud.receptor_id !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permisos sobre esta solicitud' });
    }
    if (!['pendiente', 'aprobada'].includes(solicitud.estado)) {
      return res.status(400).json({ error: 'La solicitud no se puede cancelar' });
    }

    const eraAprobada = solicitud.estado === 'aprobada';
    solicitud.estado = 'cancelada';
    await solicitud.save();

    if (eraAprobada) {
      const alimento = solicitud.alimento;
      alimento.estado = 'disponible';
      await alimento.save();
    }

    res.json({ solicitud });
  } catch (err) {
    res.status(500).json({ error: 'Error al cancelar la solicitud', details: err.message });
  }
};
