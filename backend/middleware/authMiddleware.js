import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const protect = async (req, res, next) => {
  // If an Authorization header with a Bearer token is present, verify it.
  // Otherwise, allow the request to continue as an anonymous user.
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer')) {
    try {
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecret12345');
      req.user = await User.findById(decoded.id).select('-password');
    } catch (error) {
      console.error('Auth error:', error);
      // Do not block the request; treat as unauthenticated.
    }
  }
  next();
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized as an admin' });
  }
};

export { protect, admin };
