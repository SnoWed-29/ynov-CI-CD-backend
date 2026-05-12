const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const protect = require('../middlewares/auth.middleware');

// Public routes
router.get('/', productController.getProducts);
router.get('/:id', productController.getProduct);
router.get('/category/:categoryId', productController.getProductsByCategory);

// Admin routes (protected by auth middleware)
router.post('/', protect, productController.createProduct);
router.put('/:id', protect, productController.updateProduct);
router.delete('/:id', protect, productController.deleteProduct);

module.exports = router;
