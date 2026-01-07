import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';

const authMiddleware = (req, res, next) => {
  try {
    // 1️⃣ Get Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authorization token missing or invalid'
      });
    }

    // 2️⃣ Extract token
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token not provided'
      });
    }

    // 3️⃣ Verify token
    if (!ENV.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: 'JWT secret not configured'
      });
    }

    const decoded = jwt.verify(token, ENV.JWT_SECRET);

    // 4️⃣ Attach user info to request
    req.user = decoded; 
    // example: { userId, merchantId, iat, exp }

    next();
  } catch (error) {
    // Token expired
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired, please login again'
      });
    }

    // Invalid token
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      });
    }

    // Other errors
    return res.status(500).json({
      success: false,
      message: 'Authentication failed'
    });
  }
};

export default authMiddleware;
