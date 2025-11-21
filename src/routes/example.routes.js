const express = require('express');
const router = express.Router();
const exampleController = require('../controllers/example.controller');

// GET /api/examples
router.get('/', exampleController.getAll);

// GET /api/examples/:id
router.get('/:id', exampleController.getById);

// POST /api/examples
router.post('/', exampleController.create);

// PUT /api/examples/:id
router.put('/:id', exampleController.update);

// DELETE /api/examples/:id
router.delete('/:id', exampleController.delete);

module.exports = router;

