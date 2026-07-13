const express = require('express');
const router = express.Router();

const solicitudController = require('../controllers/solicitudController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const validate = require('../middleware/validate');
const { createSolicitudValidator } = require('../validators/solicitudValidator');

router.post(
  '/',
  auth,
  role('receptor'),
  createSolicitudValidator,
  validate,
  solicitudController.create
);
router.get('/mis', auth, role('receptor'), solicitudController.misSolicitudes);
router.get('/recibidas', auth, role('donante', 'admin'), solicitudController.recibidas);
router.put('/:id/aprobar', auth, role('donante', 'admin'), solicitudController.aprobar);
router.put('/:id/rechazar', auth, role('donante', 'admin'), solicitudController.rechazar);
router.put('/:id/confirmar', auth, role('receptor'), solicitudController.confirmar);
router.put('/:id/cancelar', auth, role('receptor'), solicitudController.cancelar);

module.exports = router;
