/*
  Cart controller: manage user cart stored in User.cart field
*/

const User = require('../models/user.model');
const Product = require('../models/product.model');

// Get current user's cart
const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select('cart');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user.cart || []);
  } catch (err) {
    console.error('getCart', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Add product to cart
const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;

    if (!productId || !quantity) return res.status(400).json({ message: 'productId and quantity required' });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // If item exists in cart, update quantity else push
    const existingIndex = user.cart.findIndex((i) => i.productId?.toString() === productId);
    if (existingIndex > -1) {
      user.cart[existingIndex].quantity += quantity;
    } else {
      user.cart.push({ productId, name: product.name, price: product.price, imageUrl: product.imageUrl, quantity });
    }

    await user.save();

    res.json(user.cart);
  } catch (err) {
    console.error('addToCart', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Remove a product from cart
const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    if (!productId) return res.status(400).json({ message: 'productId required' });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.cart = user.cart.filter((i) => i.productId?.toString() !== productId);

    await user.save();

    res.json(user.cart);
  } catch (err) {
    console.error('removeFromCart', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getCart, addToCart, removeFromCart };
