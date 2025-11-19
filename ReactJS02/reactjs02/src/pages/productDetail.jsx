import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Row, 
  Col, 
  Button, 
  Spin, 
  notification, 
  Card, 
  InputNumber,
  Rate,
  Divider,
  Tag
} from 'antd';
import { ShoppingCartOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { getProductDetailApi } from '../util/api';

const ProductDetailPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true);
        const res = await getProductDetailApi(productId);
        
        if (res && res.EC === 0) {
          setProduct(res.data);
        } else {
          notification.error({
            message: 'Lỗi',
            description: res?.EM || 'Không thể tải chi tiết sản phẩm'
          });
          setTimeout(() => navigate('/products'), 2000);
        }
      } catch (error) {
        notification.error({
          message: 'Lỗi',
          description: error.message || 'Có lỗi xảy ra'
        });
        setTimeout(() => navigate('/products'), 2000);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProductDetail();
    }
  }, [productId, navigate]);

  const handleAddToCart = () => {
    notification.success({
      message: 'Thêm vào giỏ hàng',
      description: `${quantity} x ${product?.name || 'sản phẩm'} đã được thêm vào giỏ hàng`
    });
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Sản phẩm không tồn tại</h2>
        <Button type="primary" onClick={() => navigate('/products')}>
          Quay lại danh sách sản phẩm
        </Button>
      </div>
    );
  }

  const discountPercent = product.discountPrice 
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <div style={{ padding: '20px', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Breadcrumb */}
        <div style={{ marginBottom: '20px' }}>
          <Button 
            type="text" 
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/products')}
          >
            Quay lại danh sách sản phẩm
          </Button>
        </div>

        <Card>
          <Row gutter={[30, 30]}>
            {/* Images */}
            <Col xs={24} sm={24} md={12} lg={10}>
              <div style={{ marginBottom: '20px' }}>
                <div style={{
                  width: '100%',
                  height: '400px',
                  backgroundColor: '#f0f0f0',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}>
                  <img
                    src={product.image || 'https://via.placeholder.com/400x400'}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain'
                    }}
                  />
                </div>
              </div>

              {/* Image Gallery */}
              {product.images && product.images.length > 0 && (
                <Row gutter={[10, 10]}>
                  <Col span={24}>
                    <div style={{ display: 'flex', gap: '10px', overflowX: 'auto' }}>
                      {product.images.map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={`${product.name} ${idx + 1}`}
                          onClick={() => setSelectedImage(idx)}
                          style={{
                            width: '80px',
                            height: '80px',
                            objectFit: 'cover',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            border: selectedImage === idx ? '2px solid #1890ff' : '2px solid #ddd'
                          }}
                        />
                      ))}
                    </div>
                  </Col>
                </Row>
              )}
            </Col>

            {/* Product Info */}
            <Col xs={24} sm={24} md={12} lg={14}>
              {/* Category */}
              {product.category && (
                <Tag color="blue" style={{ marginBottom: '10px' }}>
                  {product.category.name}
                </Tag>
              )}

              {/* Name */}
              <h1 style={{ marginBottom: '15px', fontSize: '28px', fontWeight: 'bold' }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Rate value={product.rating || 0} disabled />
                <span style={{ color: '#999' }}>
                  ({product.reviews?.length || 0} đánh giá) | {product.views || 0} lượt xem
                </span>
              </div>

              <Divider />

              {/* Price */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                  {product.discountPrice ? (
                    <>
                      <span style={{
                        fontSize: '32px',
                        fontWeight: 'bold',
                        color: '#ff4d4f'
                      }}>
                        ${product.discountPrice.toFixed(2)}
                      </span>
                      <span style={{
                        fontSize: '18px',
                        color: '#999',
                        textDecoration: 'line-through'
                      }}>
                        ${product.price.toFixed(2)}
                      </span>
                      {discountPercent > 0 && (
                        <Tag color="red">-{discountPercent}%</Tag>
                      )}
                    </>
                  ) : (
                    <span style={{
                      fontSize: '32px',
                      fontWeight: 'bold',
                      color: '#1890ff'
                    }}>
                      ${product.price.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              {/* Stock Info */}
              <div style={{ marginBottom: '20px' }}>
                <p style={{ margin: '0 0 10px 0', color: '#666' }}>
                  <strong>Tình trạng:</strong>{' '}
                  <Tag color={product.quantity > 0 ? 'green' : 'red'}>
                    {product.quantity > 0 ? `Còn ${product.quantity} sản phẩm` : 'Hết hàng'}
                  </Tag>
                </p>
              </div>

              {/* Description */}
              <div style={{ marginBottom: '30px' }}>
                <h3>Mô tả sản phẩm</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>
                  {product.description || 'Không có mô tả'}
                </p>
              </div>

              <Divider />

              {/* Quantity & Buy */}
              <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <div>
                  <label style={{ marginRight: '10px' }}>Số lượng:</label>
                  <InputNumber
                    min={1}
                    max={product.quantity}
                    value={quantity}
                    onChange={setQuantity}
                    disabled={product.quantity === 0}
                  />
                </div>

                <Button
                  type="primary"
                  size="large"
                  icon={<ShoppingCartOutlined />}
                  onClick={handleAddToCart}
                  disabled={product.quantity === 0}
                >
                  Thêm vào giỏ hàng
                </Button>
              </div>

              {product.quantity === 0 && (
                <p style={{ color: '#ff4d4f', marginTop: '10px' }}>
                  Sản phẩm hiện tại không có sẵn
                </p>
              )}

              {product.isFeatured && (
                <Tag color="gold" style={{ marginTop: '15px' }}>
                  Sản phẩm nổi bật
                </Tag>
              )}
            </Col>
          </Row>

          {/* Reviews Section */}
          {product.reviews && product.reviews.length > 0 && (
            <>
              <Divider style={{ margin: '40px 0' }} />
              <h2>Đánh giá của khách hàng</h2>
              <Row gutter={[20, 20]}>
                {product.reviews.map((review, idx) => (
                  <Col span={24} key={idx}>
                    <Card size="small">
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <div>
                          <strong>{review.user?.name || 'Ẩn danh'}</strong>
                          <div style={{ fontSize: '12px', color: '#999' }}>
                            {new Date(review.createdAt).toLocaleDateString('vi-VN')}
                          </div>
                        </div>
                        <Rate value={review.rating} disabled />
                      </div>
                      <p>{review.comment}</p>
                    </Card>
                  </Col>
                ))}
              </Row>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ProductDetailPage;
