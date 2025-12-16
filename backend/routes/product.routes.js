const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const authMiddleware = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');

// GET all products (public)
router.get('/', productController.getAllProducts);

// GET single product (public)
router.get('/:id', productController.getProductById);

// POST create product (admin only)
router.post('/', authMiddleware, adminMiddleware, productController.createProduct);

// PUT update product (admin only)
router.put('/:id', authMiddleware, adminMiddleware, productController.updateProduct);

// DELETE product (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, productController.deleteProduct);

module.exports = router;
