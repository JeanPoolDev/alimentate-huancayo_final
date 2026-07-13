const { body } = require('express-validator');

exports.createSolicitudValidator = [
  body('alimento_id').isInt({ min: 1 }).withMessage('Alimento inválido'),
  body('cantidad_solicitada')
    .isFloat({ min: 0.01 })
    .withMessage('La cantidad solicitada debe ser mayor a 0'),
  body('mensaje').optional({ nullable: true }).isString(),
];
