const rateLimit = require('express-rate-limit');

// Rate limit cho login - tối đa 5 lần trong 15 phút
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 phút
  max: 5, // tối đa 5 requests
  message: {
    EC: -1,
    EM: 'Bạn đã thử quá nhiều lần. Vui lòng chờ 15 phút rồi thử lại',
    statusCode: 429
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req, res) => {
    // Sử dụng email hoặc user agent để track
    return req.body?.email || req.get('user-agent');
  },
  handler: (req, res) => {
    res.status(429).json({
      EC: -1,
      EM: 'Bạn đã thử quá nhiều lần. Vui lòng chờ 15 phút rồi thử lại'
    });
  }
});

// Rate limit cho register - tối đa 3 lần trong 1 giờ
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 giờ
  max: 3, // tối đa 3 requests
  message: {
    EC: -1,
    EM: 'Bạn đã tạo quá nhiều tài khoản. Vui lòng chờ 1 giờ rồi thử lại',
    statusCode: 429
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req, res) => {
    // Sử dụng email hoặc user agent để track
    return req.body?.email || req.get('user-agent');
  },
  handler: (req, res) => {
    res.status(429).json({
      EC: -1,
      EM: 'Bạn đã tạo quá nhiều tài khoản. Vui lòng chờ 1 giờ rồi thử lại'
    });
  }
});

// Rate limit cho Send OTP - tối đa 3 lần trong 10 phút
const sendOTPLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 phút
  max: 3, // tối đa 3 requests
  message: {
    EC: -1,
    EM: 'Bạn đã yêu cầu mã OTP quá nhiều lần. Vui lòng chờ 10 phút rồi thử lại',
    statusCode: 429
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req, res) => {
    return req.body?.email || req.get('user-agent');
  },
  handler: (req, res) => {
    res.status(429).json({
      EC: -1,
      EM: 'Bạn đã yêu cầu mã OTP quá nhiều lần. Vui lòng chờ 10 phút rồi thử lại'
    });
  }
});

// Rate limit cho Verify OTP - tối đa 5 lần trong 30 phút
const verifyOTPLimiter = rateLimit({
  windowMs: 30 * 60 * 1000, // 30 phút
  max: 5, // tối đa 5 requests
  message: {
    EC: -1,
    EM: 'Bạn đã thử xác minh mã OTP quá nhiều lần. Vui lòng chờ 30 phút rồi thử lại',
    statusCode: 429
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req, res) => {
    return req.body?.email || req.get('user-agent');
  },
  handler: (req, res) => {
    res.status(429).json({
      EC: -1,
      EM: 'Bạn đã thử xác minh mã OTP quá nhiều lần. Vui lòng chờ 30 phút rồi thử lại'
    });
  }
});

// General API rate limiter - tối đa 100 requests trong 15 phút (sử dụng default key generator)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    EC: -1,
    EM: 'Quá nhiều request từ phía bạn. Vui lòng chờ một chút'
  },
  standardHeaders: true,
  legacyHeaders: false,
  // Không dùng custom keyGenerator để tránh lỗi IPv6
});

module.exports = {
  loginLimiter,
  registerLimiter,
  sendOTPLimiter,
  verifyOTPLimiter,
  apiLimiter
};
