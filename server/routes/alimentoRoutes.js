const express = require('express');
const router = express.Router();

const alimentoController = require('../controllers/alimentoController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const upload = require('../middleware/upload');
const validate = require('../middleware/validate');
const {
  createAlimentoValidator,
  updateAlimentoValidator,
} = require('../validators/alimentoValidator');

router.get('/', alimentoController.list);
router.get('/mis', auth, role('donante', 'admin'), alimentoController.misAlimentos);
router.get('/:id', alimentoController.getById);

router.post(
  '/',
  auth,
  role('donante', 'admin'),
  upload.single('foto'),
  createAlimentoValidator,
  validate,
  alimentoController.create
);

router.put(
  '/:id',
  auth,
  role('donante', 'admin'),
  upload.single('foto'),
  updateAlimentoValidator,
  validate,
  alimentoController.update
);

router.delete('/:id', auth, role('donante', 'admin'), alimentoController.remove);

module.exports = router;
