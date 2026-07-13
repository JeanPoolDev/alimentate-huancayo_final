const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Perfil propio (cualquier usuario autenticado)
router.put('/me', auth, userController.updateMe);

// Gestión de usuarios (solo admin)
router.get('/', auth, role('admin'), userController.list);
router.get('/:id', auth, role('admin'), userController.getById);
router.put('/:id', auth, role('admin'), userController.update);
router.delete('/:id', auth, role('admin'), userController.remove);

module.exports = router;
