const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
// const productivityRoutes = require('./productivity.routes');
// const pdcaRoutes = require('./pdca.routes');

// Mount routes
router.use('/auth', authRoutes);
// router.use('/productivity', productivityRoutes);
// router.use('/pdca', pdcaRoutes);

// Health check
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'EPMS API is running',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
