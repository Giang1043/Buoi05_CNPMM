# HƯỚNG DẪN TRIỂN KHAI CÁC CHỨC NĂNG

## 📋 Tổng Quan

Dự án đã được cấu hình với đầy đủ các chức năng yêu cầu:

### 1. ✅ Validation Form Frontend
- **Vị trí**: `src/pages/register.jsx`, `src/pages/login.jsx`, `src/pages/forgotPassword*.jsx`
- **Tính năng**:
  - Email validation (format hợp lệ)
  - Password validation (8+ ký tự, chứa chữ in hoa, thường, số, ký tự đặc biệt)
  - Confirm password validation
  - OTP validation (6 chữ số)
  - Real-time error messages
  - Password strength indicator

### 2. ✅ 04 Lớp Bảo Mật API

#### a) **Input Validation (express-validator)**
- **File**: `src/middleware/validate.js`
- **Routes áp dụng**: 
  - `/register` - validateRegister
  - `/login` - validateLogin
  - `/forgot-password/send-otp` - validateSendOTP
  - `/forgot-password/verify-otp` - validateVerifyOTP
  - `/forgot-password/reset` - validateResetPassword

**Ví dụ:**
```javascript
POST /v1/api/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecureP@ss123"
}
```

#### b) **Rate Limiting (express-rate-limit)**
- **File**: `src/middleware/rateLimiter.js`
- **Giới hạn**:
  - Login: 5 lần/15 phút
  - Register: 3 lần/1 giờ
  - Send OTP: 3 lần/10 phút
  - Verify OTP: 5 lần/30 phút
  - General API: 100 lần/15 phút

#### c) **Authentication JWT**
- **File**: `src/middleware/auth.js`
- **Tính năng**:
  - Token verification
  - Token expiration check
  - User info extraction từ token
  - Whitelist endpoints không cần auth

#### d) **Authorization (Phân quyền)**
- **File**: `src/middleware/authorization.js`
- **Quyền Admin**: 
  - Tạo/sửa/xóa sản phẩm
  - Tạo danh mục
  - Quản lý user

- **Quyền User**:
  - Xem sản phẩm
  - Xem danh mục
  - Cập nhật profile riêng

### 3. ✅ Hiển Thị Sản Phẩm với Pagination

#### Backend API Endpoints:
```
GET /v1/api/products?page=1&limit=12&category=categoryId&search=keyword
- Response: { products[], pagination{ page, total, totalPages, hasNextPage } }

GET /v1/api/products/category/:categoryId?page=1&limit=12
- Response: { products[], category info }

GET /v1/api/products/:productId
- Response: { product detail, increment views }

GET /v1/api/categories
- Response: { categories[] }
```

#### Frontend Component:
- **File**: `src/pages/products.jsx`
- **Tính năng**:
  - Grid layout responsive
  - Pagination (12/24/36/48 sản phẩm/trang)
  - Filter theo danh mục
  - Tìm kiếm theo từ khóa (debounce 500ms)
  - Lazy loading giá trị discount
  - Image hover effect
  - Quick view & add to cart buttons

#### Database Models:
- **Category Model**: `src/models/category.js`
  - name, description, slug, image, isActive

- **Product Model**: `src/models/product.js`
  - name, description, category, price, discountPrice
  - image, images[], quantity, rating, reviews
  - views, isFeatured, isActive, timestamps

---

## 🚀 HƯỚNG DẪN SỬ DỤNG

### Backend Setup

1. **Cài đặt dependencies**:
```bash
cd ExpressJS01
npm install
```

2. **Cấu hình Environment**:
Tạo file `.env`:
```
PORT=8888
DB_HOST=mongodb://localhost:27017/fullstack
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
```

3. **Chạy server**:
```bash
npm run dev
```

### Frontend Setup

1. **Cài đặt dependencies**:
```bash
cd ReactJS01/reactjs01
npm install
```

2. **Chạy dev server**:
```bash
npm run dev
```

---

## 📝 TEST ENDPOINTS

### Authentication Endpoints

**1. Register**
```bash
curl -X POST http://localhost:8888/v1/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

**2. Login**
```bash
curl -X POST http://localhost:8888/v1/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

### Product Endpoints

**1. Get All Products (với pagination)**
```bash
curl http://localhost:8888/v1/api/products?page=1&limit=12
```

**2. Get Products by Category**
```bash
curl http://localhost:8888/v1/api/products/category/categoryId?page=1&limit=12
```

**3. Get Product Detail**
```bash
curl http://localhost:8888/v1/api/products/productId
```

**4. Get Categories**
```bash
curl http://localhost:8888/v1/api/categories
```

### Admin Endpoints

**1. Create Product** (Requires Admin Token)
```bash
curl -X POST http://localhost:8888/v1/api/products \
  -H "Authorization: Bearer token" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product Name",
    "description": "Description",
    "category": "categoryId",
    "price": 100,
    "quantity": 50
  }'
```

**2. Update Product**
```bash
curl -X PUT http://localhost:8888/v1/api/products/productId \
  -H "Authorization: Bearer token" \
  -H "Content-Type: application/json" \
  -d '{ "price": 150 }'
```

**3. Delete Product**
```bash
curl -X DELETE http://localhost:8888/v1/api/products/productId \
  -H "Authorization: Bearer token"
```

---

## 🔒 Bảo Mật - Best Practices

1. **JWT Tokens**:
   - Token lưu trong localStorage (frontend)
   - Truyền qua Authorization header: `Authorization: Bearer token`
   - Tự động hết hạn sau 7 ngày

2. **Rate Limiting**:
   - Tránh brute force attack trên login/register
   - Giới hạn OTP requests

3. **Input Validation**:
   - Kiểm tra trên frontend và backend
   - Sanitize data trước khi lưu vào DB

4. **Authorization**:
   - Kiểm tra role trước khi thực hiện hành động admin
   - User chỉ có thể cập nhật profile của mình

---

## 📊 Database Schema

### Users
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'user' | 'admin',
  isActive: Boolean,
  resetOTP: String,
  resetToken: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Categories
```javascript
{
  name: String (unique),
  description: String,
  slug: String (unique),
  image: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Products
```javascript
{
  name: String,
  description: String,
  category: ObjectId (ref: Category),
  price: Number,
  discountPrice: Number,
  image: String,
  images: [String],
  quantity: Number,
  rating: Number,
  reviews: [{user, rating, comment, createdAt}],
  slug: String,
  views: Number,
  isFeatured: Boolean,
  isActive: Boolean,
  createdBy: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🐛 Troubleshooting

### Lỗi CORS
- Kiểm tra `cors()` middleware trong server.js

### Token Invalid
- Kiểm tra JWT_SECRET trong .env
- Xóa token cũ trong localStorage

### Products không hiển thị
- Kiểm tra database connection
- Ensure categories tồn tại
- Check pagination parameters

### Rate Limit Exceeded
- Chờ timeout hết hạn
- Sử dụng IP/email khác

---

## 📦 Cấu Trúc Thư Mục

```
ExpressJS01/
├── src/
│   ├── middleware/
│   │   ├── auth.js (JWT authentication)
│   │   ├── validate.js (Input validation)
│   │   ├── rateLimiter.js (Rate limiting)
│   │   ├── authorization.js (Role-based access)
│   │   └── delay.js
│   ├── models/
│   │   ├── user.js
│   │   ├── product.js
│   │   └── category.js
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── productController.js
│   │   └── forgotPasswordController.js
│   ├── routes/
│   │   └── api.js
│   └── server.js

ReactJS01/reactjs01/
├── src/
│   ├── pages/
│   │   ├── products.jsx (Product list with pagination)
│   │   ├── register.jsx (Form validation)
│   │   ├── login.jsx (Form validation)
│   │   └── forgotPassword*.jsx
│   ├── util/
│   │   ├── api.js (API calls)
│   │   └── axios.customize.js
│   └── styles/
│       └── products.css
```

---

## ✨ Tính Năng Bổ Sung

- ✅ Password strength indicator
- ✅ OTP resend cooldown
- ✅ Product image gallery
- ✅ Search with debounce
- ✅ Responsive grid layout
- ✅ Error handling & notifications
- ✅ Loading states
- ✅ Empty states

---

Tất cả các chức năng đã được triển khai và sẵn sàng để sử dụng!
