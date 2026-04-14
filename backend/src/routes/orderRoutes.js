const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/orderController');
const { protect, authorize, optionalAuth } = require('../middleware/auth');

// Order routes
router.post('/', optionalAuth, createOrder); // Allow guest checkout
router.get('/', protect, getOrders);
router.get('/:id', optionalAuth, getOrderById);
router.put('/:id/status', protect, authorize('admin'), updateOrderStatus);

module.exports = router;
