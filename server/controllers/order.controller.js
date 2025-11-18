/*
  Order controller: create an Order from the user's cart
*/

const User = require('../models/user.model');
const Order = require('../models/order.model');

const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const shippingAddress = req.body.shippingAddress;

    if (!shippingAddress) return res.status(400).json({ message: 'Shipping address required' });

    // Populate user
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (!user.cart || user.cart.length === 0) return res.status(400).json({ message: 'Cart is empty' });

    const orderProducts = user.cart.map((item) => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity
    }));

    const totalAmount = orderProducts.reduce((sum, p) => sum + p.price * p.quantity, 0);

    // Create Order
    const order = new Order({
      user: userId,
      products: orderProducts,
      totalAmount,
      shippingAddress
    });

    await order.save();

    // Clear user cart
    user.cart = [];
    await user.save();

    res.status(201).json(order);
  } catch (err) {
    console.error('createOrder', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createOrder };
