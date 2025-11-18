const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cart.controller');
const { verifyToken } = require('../middleware/auth.middleware');

// Protect all cart routes
router.use(verifyToken);

// GET /api/cart
router.get('/', cartController.getCart);

// POST /api/cart/add
router.post('/add', cartController.addToCart);

// DELETE /api/cart/remove/:productId
router.delete('/remove/:productId', cartController.removeFromCart);

module.exports = router;
