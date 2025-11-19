import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Row, 
  Col, 
  Card, 
  Spin, 
  notification, 
  Pagination, 
  Select, 
  Input,
  Button,
  Empty
} from 'antd';
import { ShoppingCartOutlined, EyeOutlined } from '@ant-design/icons';
import { getProductsApi, getCategoriesApi } from '../util/api';
import { Link } from 'react-router-dom';
import '../styles/products.css';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [pageSize, setPageSize] = useState(12);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const debounceTimer = useRef(null);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategoriesApi();
        if (res && res.EC === 0) {
          setCategories(res.data);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  // Debounce search
  useEffect(() => {
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(searchText);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(debounceTimer.current);
  }, [searchText]);

  // Fetch products
  const fetchProducts = useCallback(async (page = 1, category = null, search = '') => {
    try {
      setLoading(true);
      const res = await getProductsApi(page, pageSize, category, search);
      
      if (res && res.EC === 0) {
        setProducts(res.data.products);
        setTotal(res.data.pagination.total);
        setTotalPages(res.data.pagination.totalPages);
      } else {
        notification.error({
          message: 'Lỗi',
          description: res?.EM || 'Không thể tải sản phẩm'
        });
      }
    } catch (error) {
      notification.error({
        message: 'Lỗi',
        description: error.message || 'Có lỗi xảy ra'
      });
    } finally {
      setLoading(false);
    }
  }, [pageSize]);

  // Load products when page, category, or search changes
  useEffect(() => {
    const categoryId = selectedCategory === 'all' ? null : selectedCategory;
    fetchProducts(currentPage, categoryId, debouncedSearch);
  }, [currentPage, selectedCategory, debouncedSearch, fetchProducts]);

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageSizeChange = (current, newSize) => {
    setPageSize(newSize);
    setCurrentPage(1);
  };

  return (
    <div style={{ padding: '20px', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '30px' }}>
          <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Danh Sách Sản Phẩm</h1>
          
          {/* Filters */}
          <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
            <Col xs={24} sm={12} md={8}>
              <Input
                placeholder="Tìm kiếm sản phẩm..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                allowClear
              />
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Select
                style={{ width: '100%' }}
                placeholder="Chọn danh mục"
                value={selectedCategory}
                onChange={handleCategoryChange}
                options={[
                  { label: 'Tất cả danh mục', value: 'all' },
                  ...categories.map(cat => ({
                    label: cat.name,
                    value: cat._id
                  }))
                ]}
              />
            </Col>
            <Col xs={24} sm={12} md={8}>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <span style={{ padding: '5px 10px', alignSelf: 'center' }}>
                  Tổng: {total} sản phẩm
                </span>
              </div>
            </Col>
          </Row>
        </div>

        {/* Products Grid */}
        <Spin spinning={loading} tip="Đang tải sản phẩm...">
          {products.length > 0 ? (
            <>
              <Row gutter={[16, 16]} style={{ marginBottom: '30px' }}>
                {products.map((product) => (
                  <Col xs={24} sm={12} md={8} lg={6} key={product._id}>
                    <Card
                      hoverable
                      cover={
                        <div style={{ height: '200px', overflow: 'hidden', backgroundColor: '#f0f0f0' }}>
                          <img
                            alt={product.name}
                            src={product.image || 'https://via.placeholder.com/200x200'}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              transition: 'transform 0.3s'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.transform = 'scale(1.1)';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.transform = 'scale(1)';
                            }}
                          />
                        </div>
                      }
                      style={{ borderRadius: '8px', height: '100%' }}
                    >
                      <div style={{ minHeight: '120px', display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ marginBottom: '10px', minHeight: '40px' }}>
                          {product.name}
                        </h3>
                        
                        {product.category && (
                          <p style={{ color: '#999', fontSize: '12px', marginBottom: '8px' }}>
                            {product.category.name}
                          </p>
                        )}

                        <div style={{ marginBottom: '10px', flex: 1 }}>
                          {product.discountPrice ? (
                            <div>
                              <span style={{ textDecoration: 'line-through', color: '#999', marginRight: '10px' }}>
                                ${product.price.toFixed(2)}
                              </span>
                              <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#ff4d4f' }}>
                                ${product.discountPrice.toFixed(2)}
                              </span>
                            </div>
                          ) : (
                            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#1890ff' }}>
                              ${product.price.toFixed(2)}
                            </span>
                          )}
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                          <Link to={`/products/${product._id}`} style={{ flex: 1 }}>
                            <Button 
                              type="primary"
                              block
                              icon={<EyeOutlined />}
                            >
                              Xem chi tiết
                            </Button>
                          </Link>
                          <Button
                            type="default"
                            icon={<ShoppingCartOutlined />}
                          >
                            Giỏ
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </Col>
                ))}
              </Row>

              {/* Pagination */}
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
                <Pagination
                  current={currentPage}
                  total={total}
                  pageSize={pageSize}
                  onChange={handlePageChange}
                  onShowSizeChange={handlePageSizeChange}
                  pageSizeOptions={['12', '24', '36', '48']}
                  showSizeChanger
                  showQuickJumper
                  showTotal={(total, range) => `${range[0]}-${range[1]} của ${total} sản phẩm`}
                />
              </div>
            </>
          ) : (
            <Empty 
              description="Không tìm thấy sản phẩm nào"
              style={{ marginTop: '50px' }}
            />
          )}
        </Spin>
      </div>
    </div>
  );
};

export default ProductsPage;
