require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');
const { iniciarCronJobs } = require('./utils/cronJobs');

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida');
  } catch (err) {
    console.error('No se pudo conectar a la base de datos:', err.message);
  }

  iniciarCronJobs();

  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
};

start();
