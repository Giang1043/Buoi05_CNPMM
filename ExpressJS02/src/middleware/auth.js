require('dotenv').config();
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const white_lists = ['/register', '/login', '/forgot-password/send-otp', '/forgot-password/verify-otp', '/forgot-password/reset', '/products'];
  
  if (white_lists.find(item => req.path === item || req.path.startsWith(item))) {
    next();
  } else {
    if (req.headers?.authorization?.split(' ')?.[1]) {
      const token = req.headers.authorization.split(' ')[1];
      // verify token
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = {
          id: decoded.id,
          email: decoded.email,
          name: decoded.name,
          role: decoded.role || 'user',
          iat: decoded.iat,
          exp: decoded.exp
        }
        console.log(">>> check token valid, user: ", decoded.email)
        next();
      } catch (error) {
        if (error.name === 'TokenExpiredError') {
          return res.status(401).json({
            EC: -1,
            EM: "Token đã hết hạn"
          })
        } else if (error.name === 'JsonWebTokenError') {
          return res.status(401).json({
            EC: -1,
            EM: "Token không hợp lệ"
          })
        } else {
          return res.status(401).json({
            EC: -1,
            EM: "Token bị hết hạn/hoặc không hợp lệ"
          })
        }
      }
    } else {
      return res.status(401).json({
        EC: -1,
        EM: "Bạn chưa truyền Access Token ở header Authorization (Bearer token)"
      })
    }
  }
}

module.exports = auth;
