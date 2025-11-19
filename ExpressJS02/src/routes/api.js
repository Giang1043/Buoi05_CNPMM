const express = require('express');
const { createUser, handleLogin, getUser, getAccount } = require('../controllers/userController');
const { sendOTP, verifyOTP, resetPassword } = require('../controllers/forgotPasswordController');
const {
  getProducts,
  getProductsByCategory,
  getProductDetail,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
  createCategory
} = require('../controllers/productController');
const auth = require('../middleware/auth');
const delay = require('../middleware/delay');
const { 
  validateRegister, 
  validateLogin, 
  validateSendOTP, 
  validateVerifyOTP, 
  validateResetPassword,
  handleValidationErrors 
} = require('../middleware/validate');
const { 
  loginLimiter, 
  registerLimiter, 
  sendOTPLimiter, 
  verifyOTPLimiter,
  apiLimiter
} = require('../middleware/rateLimiter');
const { authorizeAdminEndpoint } = require('../middleware/authorization');

const routerAPI = express.Router();

// Apply rate limiter để tất cả API requests
routerAPI.use(apiLimiter);

// Auth middleware
routerAPI.use(auth); 

routerAPI.get('/', (req, res) => {
  return res.status(200).json({
    EC: 0,
    EM: "Hello world api"
  })
})

// User Authentication Routes
routerAPI.post('/register', registerLimiter, validateRegister, handleValidationErrors, createUser);
routerAPI.post('/login', loginLimiter, validateLogin, handleValidationErrors, handleLogin);

routerAPI.get('/user', getUser);
routerAPI.get('/account', delay, getAccount);

// Forgot Password Routes
routerAPI.post('/forgot-password/send-otp', sendOTPLimiter, validateSendOTP, handleValidationErrors, sendOTP);
routerAPI.post('/forgot-password/verify-otp', verifyOTPLimiter, validateVerifyOTP, handleValidationErrors, verifyOTP);
routerAPI.post('/forgot-password/reset', validateResetPassword, handleValidationErrors, resetPassword);

// Product Routes - Public (no auth required for GET)
routerAPI.get('/products', getProducts);
routerAPI.get('/products/category/:categoryId', getProductsByCategory);
routerAPI.get('/products/:productId', getProductDetail);

// Category Routes - Public
routerAPI.get('/categories', getCategories);

// Admin Product Routes
routerAPI.post('/products', authorizeAdminEndpoint, createProduct);
routerAPI.put('/products/:productId', authorizeAdminEndpoint, updateProduct);
routerAPI.delete('/products/:productId', authorizeAdminEndpoint, deleteProduct);

// Admin Category Routes
routerAPI.post('/categories', authorizeAdminEndpoint, createCategory);

module.exports = routerAPI; //export default

