require('dotenv').config();
const jwt = require('jsonwebtoken');

// Middleware kiểm tra quyền Admin
const authorizeAdmin = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        EC: -1,
        EM: 'Bạn chưa đăng nhập'
      });
    }

    // Kiểm tra role admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        EC: -1,
        EM: 'Bạn không có quyền truy cập tài nguyên này'
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi server'
    });
  }
};

// Middleware kiểm tra quyền User (phải là chính người dùng hoặc admin)
const authorizeUser = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        EC: -1,
        EM: 'Bạn chưa đăng nhập'
      });
    }

    // Lấy userId từ params
    const userId = req.params.id || req.body.userId;
    const currentUserId = req.user.id;
    const userRole = req.user.role;

    // Nếu là admin hoặc chính người đó thì cho phép
    if (userRole === 'admin' || currentUserId === userId) {
      next();
    } else {
      return res.status(403).json({
        EC: -1,
        EM: 'Bạn không có quyền truy cập tài nguyên này'
      });
    }
  } catch (error) {
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi server'
    });
  }
};

// Middleware kiểm tra quyền edit Profile (chỉ chính người dùng hoặc admin)
const authorizeEditProfile = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        EC: -1,
        EM: 'Bạn chưa đăng nhập'
      });
    }

    const userEmail = req.body?.email || req.params.email;
    const currentUserEmail = req.user.email;
    const userRole = req.user.role;

    // Nếu là admin hoặc chính người đó thì cho phép
    if (userRole === 'admin' || currentUserEmail === userEmail) {
      next();
    } else {
      return res.status(403).json({
        EC: -1,
        EM: 'Bạn chỉ có thể chỉnh sửa thông tin cá nhân của mình'
      });
    }
  } catch (error) {
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi server'
    });
  }
};

// Middleware kiểm tra quyền truy cập endpoint Admin
const authorizeAdminEndpoint = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        EC: -1,
        EM: 'Bạn chưa đăng nhập'
      });
    }

    if (req.user.role !== 'admin') {
      return res.status(403).json({
        EC: -1,
        EM: 'Chỉ admin mới có thể truy cập endpoint này'
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi server'
    });
  }
};

module.exports = {
  authorizeAdmin,
  authorizeUser,
  authorizeEditProfile,
  authorizeAdminEndpoint
};
