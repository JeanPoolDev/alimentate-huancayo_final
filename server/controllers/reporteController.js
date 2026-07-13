const { Op, fn, col, literal } = require('sequelize');
const { User, Alimento, Solicitud, Categoria } = require('../models');

exports.dashboard = async (req, res) => {
  try {
    const [totalDonantes, totalReceptores, totalAlimentos, alimentosDisponibles, totalSolicitudes, solicitudesEntregadas, kgRescatados] =
      await Promise.all([
        User.count({ where: { role: 'donante' } }),
        User.count({ where: { role: 'receptor' } }),
        Alimento.count(),
        Alimento.count({ where: { estado: 'disponible' } }),
        Solicitud.count(),
        Solicitud.count({ where: { estado: 'entregada' } }),
        Alimento.sum('cantidad', { where: { estado: 'entregado' } }),
      ]);

    res.json({
      totalDonantes,
      totalReceptores,
      totalAlimentos,
      alimentosDisponibles,
      totalSolicitudes,
      solicitudesEntregadas,
      kgRescatados: kgRescatados || 0,
    });
  } catch (err) {
    res.status(500).json({ error: 'Error al generar el dashboard', details: err.message });
  }
};

exports.reportes = async (req, res) => {
  try {
    const { desde, hasta } = req.query;
    const where = {};
    if (desde || hasta) {
      where.created_at = {};
      if (desde) where.created_at[Op.gte] = new Date(desde);
      if (hasta) where.created_at[Op.lte] = new Date(hasta);
    }

    const porCategoria = await Alimento.findAll({
      attributes: [
        [col('categoria.nombre'), 'categoria'],
        [fn('COUNT', col('Alimento.id')), 'total'],
        [fn('SUM', col('cantidad')), 'cantidad_total'],
      ],
      include: [{ model: Categoria, as: 'categoria', attributes: [] }],
      where,
      group: ['categoria.id', 'categoria.nombre'],
      raw: true,
    });

    const donacionesPorMes = await Solicitud.findAll({
      attributes: [
        [fn('DATE_FORMAT', col('Solicitud.created_at'), '%Y-%m'), 'mes'],
        [fn('COUNT', col('Solicitud.id')), 'total'],
      ],
      where: { estado: 'entregada', ...where },
      group: [literal('mes')],
      order: [[literal('mes'), 'ASC']],
      raw: true,
    });

    res.json({ porCategoria, donacionesPorMes });
  } catch (err) {
    res.status(500).json({ error: 'Error al generar reportes', details: err.message });
  }
};

exports.exportCsv = async (req, res) => {
  try {
    const solicitudes = await Solicitud.findAll({
      include: [{ model: Alimento, as: 'alimento' }],
      order: [['created_at', 'DESC']],
    });

    const header = 'id,alimento,cantidad_solicitada,estado,receptor_id,fecha_entrega,created_at';
    const rows = solicitudes.map((s) =>
      [
        s.id,
        JSON.stringify(s.alimento?.nombre || ''),
        s.cantidad_solicitada,
        s.estado,
        s.receptor_id,
        s.fecha_entrega ? s.fecha_entrega.toISOString() : '',
        s.created_at.toISOString(),
      ].join(',')
    );

    const csv = [header, ...rows].join('\n');
    res.header('Content-Type', 'text/csv');
    res.attachment('reporte-donaciones.csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ error: 'Error al exportar reporte', details: err.message });
  }
};
