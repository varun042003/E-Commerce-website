const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { verifyToken } = require('../middleware/auth.middleware');

// Protect checkout route
router.post('/checkout', verifyToken, orderController.createOrder);

module.exports = router;
