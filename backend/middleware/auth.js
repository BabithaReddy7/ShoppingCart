const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  try {
    // Get token from the 'Authorization' header
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    // If no token, deny access
    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }
    
    // Verify the token using our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find the user in the database
    const user = await User.findById(decoded._id);
    
    // If user doesn't exist OR the token in the DB doesn't match the request token, deny access.
    // This is the core of the single-device session enforcement.
    if (!user || user.token !== token) {
      return res.status(401).json({ message: 'Token is invalid or session has been logged out.' });
    }
    
    // Attach the user object to the request for use in the route handlers
    req.user = user;
    next();
  } catch (error) {
    // If token verification fails (e.g., expired)
    res.status(400).json({ message: 'Invalid token.' });
  }
};