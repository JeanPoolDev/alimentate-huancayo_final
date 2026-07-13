const express = require('express');
const router = express.Router();

const notificacionController = require('../controllers/notificacionController');
const auth = require('../middleware/auth');

router.get('/', auth, notificacionController.misNotificaciones);
router.put('/:id/leer', auth, notificacionController.marcarLeida);

module.exports = router;
