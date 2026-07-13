const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const alimentoRoutes = require('./routes/alimentoRoutes');
const solicitudRoutes = require('./routes/solicitudRoutes');
const categoriaRoutes = require('./routes/categoriaRoutes');
const userRoutes = require('./routes/userRoutes');
const reporteRoutes = require('./routes/reporteRoutes');
const notificacionRoutes = require('./routes/notificacionRoutes');

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/alimentos', alimentoRoutes);
app.use('/api/solicitudes', solicitudRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin/usuarios', userRoutes);
app.use('/api/admin', reporteRoutes);
app.use('/api/notificaciones', notificacionRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.name === 'MulterError' || /formato de imagen/i.test(err.message || '')) {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;
