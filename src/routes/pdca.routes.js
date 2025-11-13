const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const pdcaController = require('../controllers/pdca.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validation.middleware');

// Validation
const createValidation = [
  body('organizationId').isInt().withMessage('Organization ID không hợp lệ'),
  body('title').trim().notEmpty().withMessage('Title không được để trống'),
  body('description').trim().notEmpty().withMessage('Description không được để trống'),
  body('category').trim().notEmpty().withMessage('Category không được để trống')
];

// Routes
router.post('/', protect, createValidation, validate, pdcaController.create);
router.get('/', protect, pdcaController.getAll);
router.get('/:id', protect, pdcaController.getById);
router.put('/:id', protect, pdcaController.update);
router.patch('/:id/status', protect, pdcaController.updateStatus);
router.delete('/:id', protect, pdcaController.delete);
router.get('/statistics/:organizationId', protect, pdcaController.getStatistics);

module.exports = router;
