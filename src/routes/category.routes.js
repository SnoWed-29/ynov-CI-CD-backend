const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const protect = require('../middlewares/auth.middleware');

// Public routes
router.get('/', categoryController.getCategories);
router.get('/:id', categoryController.getCategory);

// Admin routes (protected by auth middleware)
router.post('/', protect, categoryController.createCategory);
router.put('/:id', protect, categoryController.updateCategory);
router.delete('/:id', protect, categoryController.deleteCategory);

module.exports = router;
