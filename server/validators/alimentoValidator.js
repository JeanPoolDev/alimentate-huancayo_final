const { body } = require('express-validator');

exports.createAlimentoValidator = [
  body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio'),
  body('categoria_id').isInt({ min: 1 }).withMessage('Categoría inválida'),
  body('cantidad').isFloat({ min: 0.01 }).withMessage('La cantidad debe ser mayor a 0'),
  body('unidad_medida')
    .isIn(['kg', 'unidades', 'litros', 'porciones', 'cajas'])
    .withMessage('Unidad de medida inválida'),
  body('fecha_vencimiento')
    .isISO8601()
    .withMessage('Fecha de vencimiento inválida')
    .custom((value) => {
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      if (new Date(value) < hoy) {
        throw new Error('La fecha de vencimiento no puede estar en el pasado');
      }
      return true;
    }),
  body('descripcion').optional({ nullable: true }).isString(),
  body('condiciones').optional({ nullable: true }).isString(),
];

exports.updateAlimentoValidator = [
  body('nombre').optional().trim().notEmpty().withMessage('El nombre no puede estar vacío'),
  body('categoria_id').optional().isInt({ min: 1 }).withMessage('Categoría inválida'),
  body('cantidad').optional().isFloat({ min: 0.01 }).withMessage('La cantidad debe ser mayor a 0'),
  body('unidad_medida')
    .optional()
    .isIn(['kg', 'unidades', 'litros', 'porciones', 'cajas'])
    .withMessage('Unidad de medida inválida'),
  body('fecha_vencimiento').optional().isISO8601().withMessage('Fecha de vencimiento inválida'),
  body('estado')
    .optional()
    .isIn(['disponible', 'reservado', 'entregado', 'vencido'])
    .withMessage('Estado inválido'),
];
