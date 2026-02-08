const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

// POST /api/users - Register a new user
router.post('/', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ message: 'Username already exists' });
    
    // *** HASH THE PASSWORD HERE ***
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create a new user with the HASHED password
    const user = new User({ 
      username, 
      password: hashedPassword // Save the hashed password
    });
    
    await user.save();
    
    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    console.error("REGISTRATION ERROR:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /api/users/login - Login user
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: 'Invalid username or password' });
    
    // Check if user is already logged in on another device
    if (user.token) {
      return res.status(403).json({ message: 'You cannot login on another device.' });
    }
    
    // Compare the provided password with the HASHED password in the DB
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).json({ message: 'Invalid username or password' });
    
    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);
    
    // Save the new token to the database
    user.token = token;
    await user.save();
    
    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST /api/users/logout - Logout user
router.post('/logout', auth, async (req, res) => {
  try {
    // Clear the token from the database
    req.user.token = null;
    await req.user.save();
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error during logout', error: error.message });
  }
});

// GET /api/users/me - Get current user data
router.get('/me', auth, async (req, res) => {
  // The auth middleware attaches the user to req.user
  res.json(req.user);
});

module.exports = router;