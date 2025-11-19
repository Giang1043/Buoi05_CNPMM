const Product = require('../models/product');
const Category = require('../models/category');

// Lấy danh sách sản phẩm với pagination
const getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, search, sort = '-createdAt' } = req.query;
    
    // Validate pagination
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 10));
    const skip = (pageNum - 1) * limitNum;

    // Build filter
    const filter = { isActive: true };
    
    if (category) {
      const categoryDoc = await Category.findOne({ 
        $or: [
          { _id: category },
          { slug: category }
        ]
      });
      if (categoryDoc) {
        filter.category = categoryDoc._id;
      }
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Get total count
    const total = await Product.countDocuments(filter);

    // Get products
    const products = await Product.find(filter)
      .populate('category', 'name slug')
      .sort(sort)
      .skip(skip)
      .limit(limitNum)
      .select('-createdBy -__v');

    return res.status(200).json({
      EC: 0,
      EM: 'Lấy danh sách sản phẩm thành công',
      data: {
        products,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          totalPages: Math.ceil(total / limitNum),
          hasNextPage: pageNum < Math.ceil(total / limitNum),
          hasPrevPage: pageNum > 1
        }
      }
    });
  } catch (error) {
    console.error('Error getting products:', error);
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi khi lấy danh sách sản phẩm'
    });
  }
};

// Lấy sản phẩm theo danh mục (Lazy Loading)
const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { page = 1, limit = 12 } = req.query;

    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 12));
    const skip = (pageNum - 1) * limitNum;

    // Kiểm tra category tồn tại
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({
        EC: -1,
        EM: 'Danh mục không tồn tại'
      });
    }

    const total = await Product.countDocuments({ 
      category: categoryId, 
      isActive: true 
    });

    const products = await Product.find({ 
      category: categoryId, 
      isActive: true 
    })
      .populate('category', 'name slug')
      .sort('-createdAt')
      .skip(skip)
      .limit(limitNum)
      .select('-createdBy -__v');

    return res.status(200).json({
      EC: 0,
      EM: 'Lấy sản phẩm theo danh mục thành công',
      data: {
        products,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          totalPages: Math.ceil(total / limitNum),
          hasNextPage: pageNum < Math.ceil(total / limitNum),
          hasPrevPage: pageNum > 1
        },
        category: {
          id: category._id,
          name: category.name,
          slug: category.slug
        }
      }
    });
  } catch (error) {
    console.error('Error getting products by category:', error);
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi khi lấy sản phẩm theo danh mục'
    });
  }
};

// Lấy chi tiết sản phẩm
const getProductDetail = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId)
      .populate('category', 'name slug')
      .populate('reviews.user', 'name email');

    if (!product || !product.isActive) {
      return res.status(404).json({
        EC: -1,
        EM: 'Sản phẩm không tồn tại'
      });
    }

    // Tăng view count
    product.views += 1;
    await product.save();

    return res.status(200).json({
      EC: 0,
      EM: 'Lấy chi tiết sản phẩm thành công',
      data: product
    });
  } catch (error) {
    console.error('Error getting product detail:', error);
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi khi lấy chi tiết sản phẩm'
    });
  }
};

// Admin: Tạo sản phẩm mới
const createProduct = async (req, res) => {
  try {
    const { name, description, category, price, discountPrice, image, quantity } = req.body;

    // Validate required fields
    if (!name || !category || !price) {
      return res.status(400).json({
        EC: -1,
        EM: 'Thiếu thông tin bắt buộc'
      });
    }

    // Check category exists
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({
        EC: -1,
        EM: 'Danh mục không tồn tại'
      });
    }

    const newProduct = new Product({
      name,
      description,
      category,
      price,
      discountPrice,
      image,
      quantity,
      createdBy: req.user.id
    });

    await newProduct.save();
    await newProduct.populate('category', 'name slug');

    return res.status(201).json({
      EC: 0,
      EM: 'Tạo sản phẩm thành công',
      data: newProduct
    });
  } catch (error) {
    console.error('Error creating product:', error);
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi khi tạo sản phẩm'
    });
  }
};

// Admin: Cập nhật sản phẩm
const updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { name, description, category, price, discountPrice, image, quantity, isActive } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        EC: -1,
        EM: 'Sản phẩm không tồn tại'
      });
    }

    // Update fields
    if (name) product.name = name;
    if (description) product.description = description;
    if (category) {
      const categoryExists = await Category.findById(category);
      if (!categoryExists) {
        return res.status(404).json({
          EC: -1,
          EM: 'Danh mục không tồn tại'
        });
      }
      product.category = category;
    }
    if (price) product.price = price;
    if (discountPrice !== undefined) product.discountPrice = discountPrice;
    if (image) product.image = image;
    if (quantity !== undefined) product.quantity = quantity;
    if (isActive !== undefined) product.isActive = isActive;

    product.updatedAt = Date.now();
    await product.save();
    await product.populate('category', 'name slug');

    return res.status(200).json({
      EC: 0,
      EM: 'Cập nhật sản phẩm thành công',
      data: product
    });
  } catch (error) {
    console.error('Error updating product:', error);
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi khi cập nhật sản phẩm'
    });
  }
};

// Admin: Xóa sản phẩm
const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findByIdAndDelete(productId);
    if (!product) {
      return res.status(404).json({
        EC: -1,
        EM: 'Sản phẩm không tồn tại'
      });
    }

    return res.status(200).json({
      EC: 0,
      EM: 'Xóa sản phẩm thành công',
      data: product
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi khi xóa sản phẩm'
    });
  }
};

// Lấy danh sách danh mục
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true })
      .select('-__v');

    return res.status(200).json({
      EC: 0,
      EM: 'Lấy danh sách danh mục thành công',
      data: categories
    });
  } catch (error) {
    console.error('Error getting categories:', error);
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi khi lấy danh mục'
    });
  }
};

// Admin: Tạo danh mục
const createCategory = async (req, res) => {
  try {
    const { name, description, image } = req.body;

    if (!name) {
      return res.status(400).json({
        EC: -1,
        EM: 'Tên danh mục là bắt buộc'
      });
    }

    const newCategory = new Category({
      name,
      description,
      image
    });

    await newCategory.save();

    return res.status(201).json({
      EC: 0,
      EM: 'Tạo danh mục thành công',
      data: newCategory
    });
  } catch (error) {
    console.error('Error creating category:', error);
    return res.status(500).json({
      EC: -1,
      EM: 'Lỗi khi tạo danh mục'
    });
  }
};

module.exports = {
  getProducts,
  getProductsByCategory,
  getProductDetail,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
  createCategory
};
