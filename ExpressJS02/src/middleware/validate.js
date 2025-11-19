const { body, param, query, validationResult } = require('express-validator');

// Middleware để handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(err => ({
      field: err.path,
      message: err.msg
    }));
    return res.status(400).json({
      EC: -1,
      EM: "Validation error",
      errors: errorMessages
    });
  }
  next();
};

// Validation rules cho Register
const validateRegister = [
  body('email')
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage('Email không hợp lệ')
    .isLength({ min: 5, max: 100 })
    .withMessage('Email phải từ 5-100 ký tự'),
  
  body('password')
    .trim()
    .isLength({ min: 8 })
    .withMessage('Mật khẩu phải có ít nhất 8 ký tự')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
    .withMessage('Mật khẩu phải chứa chữ in hoa, chữ thường, số và ký tự đặc biệt (@$!%*?&)'),
  
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Họ tên là bắt buộc')
    .isLength({ min: 2, max: 50 })
    .withMessage('Họ tên phải từ 2-50 ký tự')
    .matches(/^[a-zA-ZÀ-ỹ\s]+$/)
    .withMessage('Họ tên chỉ được chứa ký tự chữ cái và khoảng trắng'),
];

// Validation rules cho Login
const validateLogin = [
  body('email')
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage('Email không hợp lệ'),
  
  body('password')
    .trim()
    .notEmpty()
    .withMessage('Mật khẩu là bắt buộc')
    .isLength({ min: 8 })
    .withMessage('Mật khẩu phải có ít nhất 8 ký tự'),
];

// Validation rules cho Send OTP
const validateSendOTP = [
  body('email')
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage('Email không hợp lệ'),
];

// Validation rules cho Verify OTP
const validateVerifyOTP = [
  body('email')
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage('Email không hợp lệ'),
  
  body('otp')
    .trim()
    .matches(/^\d{6}$/)
    .withMessage('Mã OTP phải là 6 chữ số'),
];

// Validation rules cho Reset Password
const validateResetPassword = [
  body('email')
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage('Email không hợp lệ'),
  
  body('otp')
    .trim()
    .matches(/^\d{6}$/)
    .withMessage('Mã OTP phải là 6 chữ số'),
  
  body('newPassword')
    .trim()
    .isLength({ min: 8 })
    .withMessage('Mật khẩu phải có ít nhất 8 ký tự')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
    .withMessage('Mật khẩu phải chứa chữ in hoa, chữ thường, số và ký tự đặc biệt'),
  
  body('resetToken')
    .trim()
    .notEmpty()
    .withMessage('Reset token là bắt buộc'),
];

module.exports = {
  handleValidationErrors,
  validateRegister,
  validateLogin,
  validateSendOTP,
  validateVerifyOTP,
  validateResetPassword
};
