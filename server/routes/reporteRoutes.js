const express = require('express');
const router = express.Router();

const reporteController = require('../controllers/reporteController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

router.get('/dashboard', auth, role('admin'), reporteController.dashboard);
router.get('/reportes/export', auth, role('admin'), reporteController.exportCsv);
router.get('/reportes', auth, role('admin'), reporteController.reportes);

module.exports = router;
