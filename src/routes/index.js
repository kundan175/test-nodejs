const express = require('express');
const router = express.Router();
const exampleRoutes = require('./example.routes');

// Mount route modules
router.use('/examples', exampleRoutes);

// API info route
router.get('/', (req, res) => {
  res.json({
    message: 'API is running',
    version: '1.0.0',
    endpoints: {
      examples: '/api/examples'
    }
  });
});

module.exports = router;

