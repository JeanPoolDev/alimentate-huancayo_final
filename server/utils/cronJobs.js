const cron = require('node-cron');
const { Op } = require('sequelize');
const { Alimento } = require('../models');

const marcarAlimentosVencidos = async () => {
  const hoy = new Date().toISOString().slice(0, 10);
  const [afectados] = await Alimento.update(
    { estado: 'vencido' },
    {
      where: {
        estado: { [Op.in]: ['disponible', 'reservado'] },
        fecha_vencimiento: { [Op.lt]: hoy },
      },
    }
  );
  if (afectados > 0) {
    console.log(`[cron] ${afectados} alimento(s) marcados como vencidos`);
  }
};

exports.marcarAlimentosVencidos = marcarAlimentosVencidos;

exports.iniciarCronJobs = () => {
  // Todos los días a medianoche
  cron.schedule('0 0 * * *', marcarAlimentosVencidos);
};
