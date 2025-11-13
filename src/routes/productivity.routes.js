const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const productivityController = require('../controllers/productivity.controller');
const { protect, authorize, checkOrganization } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validation.middleware');

// Validation
const createValidation = [
  body('organizationId').isInt().withMessage('Organization ID không hợp lệ'),
  body('period').notEmpty().withMessage('Period không được để trống'),
  body('periodType').isIn(['month', 'quarter', 'year']).withMessage('Period type không hợp lệ'),
  body('revenue').isFloat({ min: 0 }).withMessage('Revenue phải >= 0'),
  body('intermediateCost').isFloat({ min: 0 }).withMessage('Intermediate cost phải >= 0'),
  body('laborHours').isInt({ min: 1 }).withMessage('Labor hours phải > 0'),
  body('laborCost').isFloat({ min: 0 }).withMessage('Labor cost phải >= 0'),
  body('capitalCost').isFloat({ min: 0 }).withMessage('Capital cost phải >= 0')
];

// Routes
router.post('/', protect, createValidation, validate, productivityController.create);
router.get('/', protect, productivityController.getAll);
router.get('/:id', protect, productivityController.getById);
router.get('/trends/:organizationId', protect, productivityController.getTrends);
router.post('/compare', protect, productivityController.compare);

module.exports = router;
