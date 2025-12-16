const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const authMiddleware = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');

// Create order (authenticated users)
router.post('/', authMiddleware, orderController.createOrder);

// Get user's orders
router.get('/', authMiddleware, orderController.getUserOrders);

// Get all orders (admin only)
router.get('/all', authMiddleware, adminMiddleware, orderController.getAllOrders);

// Get single order by ID
router.get('/:id', authMiddleware, orderController.getOrderById);

// Update order status (admin only)
router.put('/:id/status', authMiddleware, adminMiddleware, orderController.updateOrderStatus);

module.exports = router;
