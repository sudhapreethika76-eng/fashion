import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

// Import all product images
import m1 from '../assets/images/m1.avif';
import m2 from '../assets/images/m2.avif';
import m3 from '../assets/images/m3.avif';
import m4 from '../assets/images/m4.avif';
import m5 from '../assets/images/m5.avif';
import m6 from '../assets/images/m6.avif';
import m7 from '../assets/images/m7.avif';
import m8 from '../assets/images/m8.avif';
import m9 from '../assets/images/m9.avif';
import m10 from '../assets/images/m10.avif';
import m11 from '../assets/images/m11.avif';
import m12 from '../assets/images/m12.avif';
import i1 from '../assets/images/i1.avif';
import i2 from '../assets/images/i2.avif';
import i3 from '../assets/images/i3.avif';
import i4 from '../assets/images/i4.avif';
import i5 from '../assets/images/i5.avif';
import i6 from '../assets/images/i6.avif';
import i7 from '../assets/images/i7.avif';
import i8 from '../assets/images/i8.avif';
import i9 from '../assets/images/i9.avif';
import i10 from '../assets/images/i10.avif';
import i11 from '../assets/images/i11.avif';
import i12 from '../assets/images/i12.avif';
import s1 from '../assets/images/s1.avif';
import s2 from '../assets/images/s2.avif';
import s3 from '../assets/images/s3.avif';
import s4 from '../assets/images/s4.avif';
import s5 from '../assets/images/s5.avif';
import s6 from '../assets/images/s6.avif';
import s7 from '../assets/images/s7.avif';
import s8 from '../assets/images/s8.avif';
import s9 from '../assets/images/s9.avif';
import s10 from '../assets/images/s10.avif';
import s11 from '../assets/images/s11.avif';
import s12 from '../assets/images/s12.avif';

function ProductDetail({ darkMode, addToCart, addToWishlist }) {
  const { productId } = useParams();
  const navigate = useNavigate();
  
  // State for tracking added items
  const [addedToCart, setAddedToCart] = useState(false);
  const [addedToWishlist, setAddedToWishlist] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');

  // Sample product data - in a real app, you'd fetch this based on productId
  const allProducts = [
    // Men's products
    { id: 1, name: "Classic White Shirt", price: 1299, category: "men", colors: ["#FFFFFF", "#F5F5F5", "#E8E8E8", "#DCDCDC"], views: [m1, m2, m3] },
    { id: 2, name: "Denim Jeans", price: 2499, category: "men", colors: ["#1E90FF", "#4169E1", "#0000CD", "#00008B"], views: [m2, m3, m4] },
    { id: 3, name: "Sports T-Shirt", price: 899, category: "men", colors: ["#FF4500", "#FF6347", "#FF7F50", "#FA8072"], views: [m3, m4, m5] },
    { id: 4, name: "Formal Suit", price: 5999, category: "men", colors: ["#2F4F4F", "#000000", "#696969", "#708090"], views: [m4, m5, m6] },
    { id: 5, name: "Casual Shorts", price: 1099, category: "men", colors: ["#228B22", "#32CD32", "#90EE90", "#98FB98"], views: [m5, m6, m7] },
    { id: 6, name: "Polo Shirt", price: 1499, category: "men", colors: ["#4B0082", "#8A2BE2", "#9400D3", "#9932CC"], views: [m6, m7, m8] },
    { id: 7, name: "Leather Jacket", price: 4499, category: "men", colors: ["#8B4513", "#A0522D", "#D2691E", "#DEB887"], views: [m7, m8, m9] },
    { id: 8, name: "Business Shirt", price: 1799, category: "men", colors: ["#4682B4", "#1E90FF", "#00BFFF", "#87CEEB"], views: [m8, m9, m10] },
    { id: 9, name: "Track Pants", price: 1299, category: "men", colors: ["#000000", "#2F4F4F", "#696969", "#708090"], views: [m9, m10, m11] },
    { id: 10, name: "Hoodie", price: 1999, category: "men", colors: ["#800080", "#8B008B", "#9370DB", "#8A2BE2"], views: [m10, m11, m12] },
    { id: 11, name: "Formal Trousers", price: 2299, category: "men", colors: ["#4B0082", "#8A2BE2", "#9400D3", "#9932CC"], views: [m11, m12, m1] },
    { id: 12, name: "Summer Shorts", price: 999, category: "men", colors: ["#FFD700", "#FFA500", "#FF8C00", "#FF7F50"], views: [m12, m1, m2] },
    
    // Women's products
    { id: 101, name: "Floral Summer Dress", price: 1999, category: "women", colors: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"], views: [i1, i2, i3] },
    { id: 102, name: "Red Party Gown", price: 3499, category: "women", colors: ["#FF0000", "#8B0000", "#DC143C", "#B22222"], views: [i2, i3, i4] },
    { id: 103, name: "Casual Cotton Dress", price: 1499, category: "women", colors: ["#F0E68C", "#DDA0DD", "#F5DEB3", "#FFE4B5"], views: [i3, i4, i5] },
    { id: 104, name: "Evening Black Dress", price: 2999, category: "women", colors: ["#000000", "#2F4F4F", "#696969", "#708090"], views: [i4, i5, i6] },
    { id: 105, name: "Elegant Maxi Dress", price: 2599, category: "women", colors: ["#9370DB", "#8A2BE2", "#9400D3", "#9932CC"], views: [i5, i6, i7] },
    { id: 106, name: "Printed Kurti Style", price: 1799, category: "women", colors: ["#FF69B4", "#FF1493", "#C71585", "#DB7093"], views: [i6, i7, i8] },
    { id: 107, name: "Western Bodycon Dress", price: 3299, category: "women", colors: ["#FF4500", "#FF6347", "#FF7F50", "#FA8072"], views: [i7, i8, i9] },
    { id: 108, name: "Office Wear Dress", price: 2199, category: "women", colors: ["#4682B4", "#1E90FF", "#00BFFF", "#87CEEB"], views: [i8, i9, i10] },
    { id: 109, name: "Traditional Ethnic Dress", price: 2799, category: "women", colors: ["#FFD700", "#FFA500", "#FF8C00", "#FF7F50"], views: [i9, i10, i11] },
    { id: 110, name: "Denim Dress", price: 2399, category: "women", colors: ["#1E90FF", "#4169E1", "#0000CD", "#00008B"], views: [i10, i11, i12] },
    { id: 111, name: "Pink Party Dress", price: 3099, category: "women", colors: ["#FFB6C1", "#FFC0CB", "#FF69B4", "#FF1493"], views: [i11, i12, i1] },
    { id: 112, name: "Boho Style Dress", price: 1899, category: "women", colors: ["#D2691E", "#CD853F", "#DEB887", "#F4A460"], views: [i12, i1, i2] },
    
    // Shoes products
    { id: 201, name: "Running Sports Shoes", price: 2999, category: "shoes", colors: ["#FF0000", "#000000", "#0000FF", "#FFFFFF"], views: [s1, s2, s3] },
    { id: 202, name: "Formal Leather Shoes", price: 4499, category: "shoes", colors: ["#FF6347", "#FF4500", "#FF7F50", "#FA8072"], views: [s2, s3, s4] },
    { id: 203, name: "Casual Sneakers", price: 1999, category: "shoes", colors: ["#8B4513", "#A0522D", "#D2691E", "#DEB887"], views: [s3, s4, s5] },
    { id: 204, name: "High-Top Basketball Shoes", price: 3499, category: "shoes", colors: ["#000000", "#2F4F4F", "#696969", "#708090"], views: [s4, s5, s6] },
    { id: 205, name: "Loafers for Men", price: 2499, category: "shoes", colors: ["#808080", "#A9A9A9", "#D3D3D3", "#F5F5F5"], views: [s5, s6, s7] },
    { id: 206, name: "Women's Heels", price: 2799, category: "shoes", colors: ["#008000", "#228B22", "#32CD32", "#90EE90"], views: [s6, s7, s8] },
    { id: 207, name: "Hiking Boots", price: 3999, category: "shoes", colors: ["#FF8C00", "#FFA500", "#FFD700", "#FFFF00"], views: [s7, s8, s9] },
    { id: 208, name: "Canvas Shoes", price: 1599, category: "shoes", colors: ["#4B0082", "#8A2BE2", "#9400D3", "#9932CC"], views: [s8, s9, s10] },
    { id: 209, name: "Party Wear Shoes", price: 3299, category: "shoes", colors: ["#8B4513", "#A0522D", "#D2691E", "#654321"], views: [s9, s10, s1] },
    { id: 210, name: "Walking Shoes", price: 2299, category: "shoes", colors: ["#2F4F4F", "#000080", "#191970", "#00008B"], views: [s10, s1, s2] },
    { id: 211, name: "Athletic Training Shoes", price: 2899, category: "shoes", colors: ["#FF69B4", "#FFC0CB", "#DC143C", "#FF0033"], views: [s11, s12, s1] },
    { id: 212, name: "Slip-On Shoes", price: 1799, category: "shoes", colors: ["#C71585", "#DA70D6", "#FFC5C5", "#FFB6C1"], views: [s12, s1, s2] }
  ];

  const product = allProducts.find(p => p.id === parseInt(productId));

  if (!product) {
    return (
      <div className="main-content">
        <div className="container mt-4">
          <div className="text-center">
            <h4>Product not found</h4>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Image mapping object
  const imageMap = {
    m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12,
    i1, i2, i3, i4, i5, i6, i7, i8, i9, i10, i11, i12,
    s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12
  };

  // Get image source from mapping
  const getImageSrc = (imageName) => {
    return imageMap[imageName] || imageMap.m1; // Fallback to m1 if image not found
  };

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
    setAddedToWishlist(true);
    setTimeout(() => setAddedToWishlist(false), 2000);
  };

  return (
    <div className="main-content" style={{ backgroundColor: darkMode ? '#1a1a1a' : '#f8f9fa', minHeight: '100vh' }}>
      <div className="container py-4">
        <button 
          className="btn btn-outline-secondary mb-4" 
          onClick={() => navigate(-1)}
          style={{ border: 'none', fontSize: '16px' }}
        >
          ← Back to Products
        </button>

        <div className="row">
          {/* Product Images */}
          <div className="col-lg-6 col-md-12 mb-4">
            <div className="product-image-container">
              <div className="main-image-wrapper mb-3 position-relative">
                <img
                  src={product.views[selectedImage]}
                  alt={product.name}
                  className="img-fluid w-100"
                  style={{ 
                    height: "450px", 
                    objectFit: "cover", 
                    borderRadius: "12px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
                  }}
                />
                {selectedColor && (
                  <div 
                    className="position-absolute top-0 end-0 m-3"
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      backgroundColor: selectedColor,
                      border: "2px solid white",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
                    }}
                  />
                )}
              </div>
              
              {/* Thumbnail Images */}
              <div className="thumbnail-gallery d-flex gap-2 overflow-auto">
                {product.views.map((view, index) => (
                  <img
                    key={index}
                    src={view}
                    alt={`${product.name} view ${index + 1}`}
                    className={`thumbnail-img ${selectedImage === index ? 'active' : ''}`}
                    style={{ 
                      height: "70px", 
                      width: "70px", 
                      objectFit: "cover", 
                      borderRadius: "8px",
                      cursor: "pointer",
                      border: selectedImage === index ? "3px solid #007bff" : "2px solid #e9ecef",
                      opacity: selectedImage === index ? 1 : 0.7,
                      transition: "all 0.3s ease"
                    }}
                    onClick={() => setSelectedImage(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="col-lg-6 col-md-12">
            <div className="product-info">
              <div className="mb-3">
                <span className="badge bg-secondary text-white me-2" style={{ fontSize: '12px' }}>
                  {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </span>
                <span className="badge bg-success text-white" style={{ fontSize: '12px' }}>
                  In Stock
                </span>
              </div>
              
              <h1 className="mb-3" style={{ fontSize: '28px', fontWeight: '600', color: darkMode ? '#fff' : '#212529' }}>
                {product.name}
              </h1>
              
              <div className="price-section mb-4">
                <h2 className="text-primary mb-0" style={{ fontSize: '32px', fontWeight: '700' }}>
                  ₹{product.price.toLocaleString('en-IN')}
                </h2>
                <small className="text-muted" style={{ textDecoration: 'line-through' }}>
                  ₹{Math.floor(product.price * 1.3).toLocaleString('en-IN')}
                </small>
                <span className="badge bg-danger text-white ms-2" style={{ fontSize: '11px' }}>
                  30% OFF
                </span>
              </div>
              
              

              

              {/* Action Buttons */}
              <div className="action-buttons mb-4">
                <div className="d-grid gap-2">
                  <button
                    className={`btn ${addedToCart ? 'btn-success' : 'btn-primary'} btn-lg py-3`}
                    onClick={handleAddToCart}
                    style={{
                      borderRadius: "10px",
                      fontWeight: '600',
                      fontSize: '16px',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {addedToCart ? (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Added to Cart Successfully!
                      </>
                    ) : (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                          <circle cx="9" cy="21" r="1"></circle>
                          <circle cx="20" cy="21" r="1"></circle>
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        Add to Cart
                      </>
                    )}
                  </button>

                  <button
                    className={`btn ${addedToWishlist ? 'btn-danger' : 'btn-outline-danger'} btn-lg py-3`}
                    onClick={handleAddToWishlist}
                    style={{
                      borderRadius: "10px",
                      fontWeight: '600',
                      fontSize: '16px',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {addedToWishlist ? (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" className="me-2">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        Added to Wishlist
                      </>
                    ) : (
                      <>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        Add to Wishlist
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Product Features */}
              <div className="product-features mb-4">
                <h5 className="mb-3" style={{ fontSize: '16px', fontWeight: '500' }}>Product Highlights</h5>
                <div className="row g-2">
                  <div className="col-6">
                    <div className="d-flex align-items-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success me-2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <small>Premium Quality</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success me-2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <small>Fast Delivery</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success me-2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <small>Easy Returns</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success me-2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <small>Secure Payment</small>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="additional-info">
                <div className="border-top pt-3">
                  <div className="row">
                    <div className="col-6 mb-2">
                      <small className="text-muted">Product ID:</small>
                      <div className="fw-semibold">{product.id}</div>
                    </div>
                    <div className="col-6 mb-2">
                      <small className="text-muted">Brand:</small>
                      <div className="fw-semibold">FashionHub</div>
                    </div>
                    <div className="col-12">
                      <small className="text-muted">Category:</small>
                      <div className="fw-semibold text-capitalize">{product.category}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
