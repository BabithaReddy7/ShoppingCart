const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// GET /api/items - Get all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /api/items - Add a new item (for testing)
router.post('/', async (req, res) => {
  try {
    const { name, price, description, image } = req.body;
    const item = new Item({ name, price, description, image });
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;