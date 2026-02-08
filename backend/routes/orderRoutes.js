const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

// POST /api/orders - Create order from cart
router.post('/', auth, async (req, res) => {
  try {
    const userId = req.user._id;
    
    const cart = await Cart.findOne({ userId }).populate('items.itemId');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }
    
    let totalAmount = 0;
    const orderItems = cart.items.map(cartItem => {
      const price = cartItem.itemId.price;
      const quantity = cartItem.quantity;
      totalAmount += price * quantity;
      return { itemId: cartItem.itemId._id, quantity, price };
    });
    
    const order = new Order({
      userId,
      items: orderItems,
      totalAmount
    });
    
    await order.save();
    
    // Clear the cart after placing the order
    cart.items = [];
    await cart.save();
    
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/orders - Get user's orders
router.get('/', auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await Order.find({ userId }).populate('items.itemId').sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;