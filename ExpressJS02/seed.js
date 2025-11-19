require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./src/models/category');
const Product = require('./src/models/product');
const connection = require('./src/config/database');

const seedDatabase = async () => {
  try {
    await connection();
    console.log('Connected to database');

    // Drop collections and indexes
    try {
      await mongoose.connection.collection('categories').drop();
      await mongoose.connection.collection('products').drop();
      console.log('Dropped existing collections');
    } catch (error) {
      console.log('Collections do not exist yet');
    }

    // Clear indexes
    try {
      await Category.collection.dropIndexes();
      await Product.collection.dropIndexes();
    } catch (error) {
      console.log('Indexes cleared or do not exist');
    }

    console.log('Cleared existing data');

    // Create categories - Đồ ăn & Thức uống (using save() to trigger pre-save hooks)
    const categoryData = [
      {
        name: 'Cà Phê',
        description: 'Các loại cà phê ngon từ khắp nơi trên thế giới',
        image: 'https://via.placeholder.com/300x200?text=Coffee'
      },
      {
        name: 'Trà',
        description: 'Trà tươi và trà ướp hương hàng ngày',
        image: 'https://via.placeholder.com/300x200?text=Tea'
      },
      {
        name: 'Nước Ngọt',
        description: 'Nước ngọt mát lạnh và đồ uống có ga',
        image: 'https://via.placeholder.com/300x200?text=Soft+Drinks'
      },
      {
        name: 'Bánh Mì',
        description: 'Các loại bánh mì tươi ngon hàng ngày',
        image: 'https://via.placeholder.com/300x200?text=Bread'
      },
      {
        name: 'Đồ Ăn Nhanh',
        description: 'Thức ăn nhanh tiện lợi và ngon miệng',
        image: 'https://via.placeholder.com/300x200?text=Fast+Food'
      },
      {
        name: 'Tráng Miệng',
        description: 'Các loại tráng miệng và bánh ngọt',
        image: 'https://via.placeholder.com/300x200?text=Desserts'
      }
    ];

    const categories = [];
    for (const cat of categoryData) {
      const category = new Category(cat);
      const saved = await category.save();
      categories.push(saved);
    }
    console.log('Created categories:', categories.length);

    // Create products - 20 sản phẩm đồ ăn & thức uống
    const products = [
      // Cà Phê (4 sản phẩm)
      {
        name: 'Cà Phê Đen Đậm',
        slug: 'ca-phe-den-dam',
        description: 'Cà phê đen đậm đà, thơm ngon, được rang tươi mỗi ngày',
        category: categories[0]._id,
        price: 25000,
        discountPrice: 20000,
        image: 'https://via.placeholder.com/300x300?text=Espresso',
        quantity: 100,
        isFeatured: true
      },
      {
        name: 'Cà Phê Sữa Nóng',
        slug: 'ca-phe-sua-nong',
        description: 'Cà phê sữa nóng béo thơm, kết hợp hoàn hảo',
        category: categories[0]._id,
        price: 30000,
        discountPrice: 25000,
        image: 'https://via.placeholder.com/300x300?text=Coffee+Milk',
        quantity: 80
      },
      {
        name: 'Cà Phê Lạnh Kem',
        slug: 'ca-phe-lanh-kem',
        description: 'Cà phê lạnh kèm kem tươi, mát lạnh ngon lành',
        category: categories[0]._id,
        price: 35000,
        discountPrice: 30000,
        image: 'https://via.placeholder.com/300x300?text=Cold+Coffee',
        quantity: 90
      },
      {
        name: 'Cappuccino',
        slug: 'cappuccino',
        description: 'Cappuccino thơm ngon theo công thức Ý truyền thống',
        category: categories[0]._id,
        price: 40000,
        discountPrice: 35000,
        image: 'https://via.placeholder.com/300x300?text=Cappuccino',
        quantity: 70,
        isFeatured: true
      },

      // Trà (3 sản phẩm)
      {
        name: 'Trà Xanh Đặc Biệt',
        slug: 'tra-xanh-dac-biet',
        description: 'Trà xanh nguyên chất từ núi cao, giàu chất chống oxy hóa',
        category: categories[1]._id,
        price: 20000,
        discountPrice: 18000,
        image: 'https://via.placeholder.com/300x300?text=Green+Tea',
        quantity: 120
      },
      {
        name: 'Trà Hoa Cúc Mật Ong',
        slug: 'tra-hoa-cuc-mat-ong',
        description: 'Trà hoa cúc tươi kết hợp với mật ong nguyên chất',
        category: categories[1]._id,
        price: 25000,
        discountPrice: 22000,
        image: 'https://via.placeholder.com/300x300?text=Flower+Tea',
        quantity: 95
      },
      {
        name: 'Trà Oolong Quân Vương',
        slug: 'tra-oolong-quan-vuong',
        description: 'Trà Oolong cao cấp, hương thơm tinh tế và sang trọng',
        category: categories[1]._id,
        price: 45000,
        discountPrice: 40000,
        image: 'https://via.placeholder.com/300x300?text=Oolong+Tea',
        quantity: 50,
        isFeatured: true
      },

      // Nước Ngọt (3 sản phẩm)
      {
        name: 'Nước Cam Tươi Ép',
        slug: 'nuoc-cam-tuoi-ep',
        description: 'Nước cam tươi ép từ cam ngon, giàu vitamin C',
        category: categories[2]._id,
        price: 30000,
        discountPrice: 25000,
        image: 'https://via.placeholder.com/300x300?text=Orange+Juice',
        quantity: 110
      },
      {
        name: 'Nước Dâu Tây Tươi',
        slug: 'nuoc-dau-tay-tuoi',
        description: 'Nước dâu tây tươi ngon, ngọt tự nhiên không đường',
        category: categories[2]._id,
        price: 35000,
        discountPrice: 30000,
        image: 'https://via.placeholder.com/300x300?text=Strawberry',
        quantity: 75
      },
      {
        name: 'Nước Chanh Mật Ong',
        slug: 'nuoc-chanh-mat-ong',
        description: 'Nước chanh mật ong mát lạnh, thanh mát và tốt cho sức khỏe',
        category: categories[2]._id,
        price: 25000,
        discountPrice: 20000,
        image: 'https://via.placeholder.com/300x300?text=Lemon+Honey',
        quantity: 130,
        isFeatured: true
      },

      // Bánh Mì (4 sản phẩm)
      {
        name: 'Bánh Mì Trắng Tươi',
        slug: 'banh-mi-trang-tuoi',
        description: 'Bánh mì trắng mềm tơi, vừa nướng xong, thơm lừng',
        category: categories[3]._id,
        price: 15000,
        discountPrice: 12000,
        image: 'https://via.placeholder.com/300x300?text=White+Bread',
        quantity: 150
      },
      {
        name: 'Bánh Mì Lúa Mạch',
        slug: 'banh-mi-lua-mach',
        description: 'Bánh mì lúa mạch giàu dinh dưỡng, tốt cho tiêu hóa',
        category: categories[3]._id,
        price: 20000,
        discountPrice: 17000,
        image: 'https://via.placeholder.com/300x300?text=Wheat+Bread',
        quantity: 100
      },
      {
        name: 'Bánh Mì Nho Nho',
        slug: 'banh-mi-nho-nho',
        description: 'Bánh mì lúa mạch hạt nho thơm ngon và hấp dẫn',
        category: categories[3]._id,
        price: 22000,
        discountPrice: 19000,
        image: 'https://via.placeholder.com/300x300?text=Raisin+Bread',
        quantity: 85
      },
      {
        name: 'Bánh Mì Croissant',
        slug: 'banh-mi-croissant',
        description: 'Bánh croissant phương Pháp giòn rụm, mềm mịn bên trong',
        category: categories[3]._id,
        price: 28000,
        discountPrice: 24000,
        image: 'https://via.placeholder.com/300x300?text=Croissant',
        quantity: 60,
        isFeatured: true
      },

      // Đồ Ăn Nhanh (3 sản phẩm)
      {
        name: 'Gà Rán Vàng Ươm',
        slug: 'ga-ran-vang-uom',
        description: 'Gà rán vàng ươm, giòn ngoài mềm trong, gia vị vừa phải',
        category: categories[4]._id,
        price: 45000,
        discountPrice: 38000,
        image: 'https://via.placeholder.com/300x300?text=Fried+Chicken',
        quantity: 70
      },
      {
        name: 'Burger Bò Tươi',
        slug: 'burger-bo-tuoi',
        description: 'Burger bò tươi với rau xà lách, cà chua, bánh mềm',
        category: categories[4]._id,
        price: 50000,
        discountPrice: 42000,
        image: 'https://via.placeholder.com/300x300?text=Burger',
        quantity: 55,
        isFeatured: true
      },
      {
        name: 'Pizza Margherita',
        slug: 'pizza-margherita',
        description: 'Pizza Margherita kinh điển với phô mai và cà chua',
        category: categories[4]._id,
        price: 55000,
        discountPrice: 48000,
        image: 'https://via.placeholder.com/300x300?text=Pizza',
        quantity: 45
      },

      // Tráng Miệng (3 sản phẩm)
      {
        name: 'Kem Vanila Mịn',
        slug: 'kem-vanila-min',
        description: 'Kem vanila mịn mềm, làm từ sữa tươi nguyên chất',
        category: categories[5]._id,
        price: 30000,
        discountPrice: 25000,
        image: 'https://via.placeholder.com/300x300?text=Ice+Cream',
        quantity: 85
      },
      {
        name: 'Bánh Chocolate Đen',
        slug: 'banh-chocolate-den',
        description: 'Bánh chocolate đen đắng ngon, ẩm mềm và thơm',
        category: categories[5]._id,
        price: 35000,
        discountPrice: 30000,
        image: 'https://via.placeholder.com/300x300?text=Chocolate+Cake',
        quantity: 60,
        isFeatured: true
      },
      {
        name: 'Tiramisu Truyền Thống',
        slug: 'tiramisu-truyen-thong',
        description: 'Tiramisu Ý truyền thống, ẩm, thơm cà phê, béo mặn',
        category: categories[5]._id,
        price: 40000,
        discountPrice: 35000,
        image: 'https://via.placeholder.com/300x300?text=Tiramisu',
        quantity: 50
      }
    ];

    // Save products one by one to trigger pre-save hooks
    for (const productData of products) {
      const product = new Product(productData);
      await product.save();
    }
    console.log('Created products:', products.length);

    console.log('✅ Database seeded successfully!');
    console.log(`
    🎉 Seed Complete:
    - Categories: ${categories.length}
    - Products: ${products.length}
    
    Categories:
    - Cà Phê (4 products)
    - Trà (3 products)
    - Nước Ngọt (3 products)
    - Bánh Mì (4 products)
    - Đồ Ăn Nhanh (3 products)
    - Tráng Miệng (3 products)
    `);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
