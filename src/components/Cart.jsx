import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';

const Cart = ({ cartItems, darkMode, removeFromCart, cartQuantities, setCartQuantities }) => {
  const [selectedColors, setSelectedColors] = useState({});
  const [selectedViews, setSelectedViews] = useState({});
  const [selectedSizes, setSelectedSizes] = useState({});

  const handleColorChange = (index, color) => {
    setSelectedColors(prev => ({ ...prev, [index]: color }));
  };

  const handleViewChange = (index, viewIndex) => {
    setSelectedViews(prev => ({ ...prev, [index]: viewIndex }));
  };

  const handleSizeChange = (index, size) => {
    setSelectedSizes(prev => ({ ...prev, [index]: size }));
  };

  const getSelectedImage = (item, index) => {
    const viewIndex = selectedViews[index] || 0;
    if (item.views && item.views[viewIndex]) {
      return item.views[viewIndex];
    }
    return item.image;
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    setCartQuantities(prev => ({ ...prev, [index]: newQuantity }));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item, index) => {
      const quantity = cartQuantities[index] || 1;
      const price = parseFloat(item.price) || 0;
      return total + (price * quantity);
    }, 0);
  };

  const calculateTax = () => {
    return Math.round(calculateSubtotal() * 0.18);
  };

  const calculateShipping = () => {
    return calculateSubtotal() >= 2000 ? 0 : 99;
  };

  const calculateGrandTotal = () => {
    return calculateSubtotal() + calculateTax() + calculateShipping();
  };

  const getDressDetails = (dressName) => {
    const details = {
      "Floral Summer Dress": {
        brand: "FashionHub",
        material: "Cotton Blend",
        size: "Available in S, M, L, XL",
        color: "Blue with Floral Print",
        description: "Perfect for summer outings with breathable fabric",
        care: "Machine wash cold, tumble dry low"
      },
      "Red Party Gown": {
        brand: "ElegantWear",
        material: "Silk Blend",
        size: "Available in M, L, XL",
        color: "Rich Red",
        description: "Stunning evening gown for special occasions",
        care: "Dry clean only"
      },
      "Casual Cotton Dress": {
        brand: "ComfortStyle",
        material: "100% Cotton",
        size: "Available in S, M",
        color: "Pure White",
        description: "Comfortable everyday wear with relaxed fit",
        care: "Machine wash cold, line dry"
      },
      "Evening Black Dress": {
        brand: "NightElegance",
        material: "Polyester Blend",
        size: "Available in S, M, L",
        color: "Classic Black",
        description: "Sophisticated evening wear with elegant design",
        care: "Dry clean recommended"
      },
      "Elegant Maxi Dress": {
        brand: "BohoChic",
        material: "Rayon Blend",
        size: "Available in M, L",
        color: "Soft Pink",
        description: "Flowing maxi dress for beach and casual events",
        care: "Hand wash cold, hang dry"
      },
      "Printed Kurti Style": {
        brand: "EthnicWear",
        material: "Cotton",
        size: "Available in S, M, L",
        color: "Green with Ethnic Print",
        description: "Traditional design with modern comfort",
        care: "Machine wash cold"
      },
      "Western Bodycon Dress": {
        brand: "TrendyStyle",
        material: "Spandex Blend",
        size: "Available in XS, S, M",
        color: "Classic Black",
        description: "Form-fitting western style for nights out",
        care: "Hand wash cold"
      },
      "Office Wear Dress": {
        brand: "Professional",
        material: "Polyester",
        size: "Available in M, L",
        color: "Navy Blue",
        description: "Professional attire for workplace elegance",
        care: "Machine wash, hang dry"
      },
      "Traditional Ethnic Dress": {
        brand: "Heritage",
        material: "Silk",
        size: "Available in S, M, L",
        color: "Maroon with Gold",
        description: "Traditional ethnic wear with intricate details",
        care: "Dry clean only"
      },
      "Denim Dress": {
        brand: "CasualDenim",
        material: "Denim",
        size: "Available in S, M, L",
        color: "Classic Blue",
        description: "Casual denim dress for everyday style",
        care: "Machine wash cold"
      },
      "Pink Party Dress": {
        brand: "PartyGlam",
        material: "Satin",
        size: "Available in S, M",
        color: "Vibrant Pink",
        description: "Eye-catching party dress for celebrations",
        care: "Dry clean recommended"
      },
      "Boho Style Dress": {
        brand: "BohoVibes",
        material: "Cotton Blend",
        size: "Available in M, L",
        color: "Earth Brown",
        description: "Bohemian style with free-spirited design",
        care: "Machine wash cold"
      }
    };

    return details[dressName] || {
      brand: "FashionHub",
      material: "Premium Fabric",
      size: "Multiple Sizes Available",
      color: "Available Colors",
      description: "High-quality dress with elegant design",
      care: "Follow care instructions"
    };
  };

  if (cartItems.length === 0) {
    return (
      <div className={`cart-page ${darkMode ? 'dark' : 'light'}`}>
        <div className="main-content">
          <div className="container mt-5 pt-5">
          <div className="empty-cart text-center py-5">
            <div className="mb-4">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
            <h2>Your Shopping Cart is Empty</h2>
            <p className="text-muted mb-2">Looks like you haven't added any items yet!</p>
            <p className="text-muted mb-4">Discover our latest collection of fashionable dresses</p>
            <div className="d-flex gap-3 justify-content-center">
              <Link to="/" className="btn btn-dark btn-lg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                Shop Now
              </Link>
              <Link to="/women" className="btn btn-outline-dark btn-lg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Browse Collection
              </Link>
            </div>
            <div className="mt-4">
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body text-center">
                      <div className="text-primary mb-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        </svg>
                      </div>
                      <h6 className="card-title">Secure Shopping</h6>
                      <small className="text-muted">100% secure transactions</small>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body text-center">
                      <div className="text-success mb-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 11l3 3L22 4"></path>
                          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                        </svg>
                      </div>
                      <h6 className="card-title">Authentic Products</h6>
                      <small className="text-muted">Quality guaranteed</small>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm">
                    <div className="card-body text-center">
                      <div className="text-info mb-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                          <line x1="1" y1="10" x2="23" y2="10"></line>
                        </svg>
                      </div>
                      <h6 className="card-title">Easy Returns</h6>
                      <small className="text-muted">30-day return policy</small>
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

  return (
    <div className={`cart-page ${darkMode ? 'dark' : 'light'}`}>
      <div className="main-content">
        <div className="container mt-5 pt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5>Shopping Cart ({cartItems.length} items)</h5>
          <Link to="/" className="btn btn-outline-dark">
            Continue Shopping
          </Link>
        </div>
        
        <div className="row">
          {/* Cart Items */}
          <div className="col-md-8">
            {cartItems.map((item, index) => {
              const details = getDressDetails(item.name);
              const quantity = cartQuantities[index] || 1;
              const itemTotal = (parseFloat(item.price) || 0) * quantity;
              
              return (
                <div key={item.uniqueId || index} className="cart-item mb-4">
                  <div className="card">
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-3">
                          <div className="cart-item-image">
                            {/* Main Product Image */}
                            <img 
                              src={getSelectedImage(item, index)} 
                              alt={item.name}
                              className="img-fluid rounded mb-2"
                              style={{ height: "200px", objectFit: "cover", width: "100%", transition: "all 0.3s ease" }}
                            />
                            
                            
                            {/* Product Views - Hide for coupon items */}
                            {!item.name.toLowerCase().includes('coupon') && !item.name.toLowerCase().includes('deal') && !item.name.toLowerCase().includes('off') && !item.name.toLowerCase().includes('save') && !item.name.toLowerCase().includes('discount') && !item.name.toLowerCase().includes('sale') && !item.name.toLowerCase().includes('special') && !item.name.toLowerCase().includes('flash') && !item.name.toLowerCase().includes('student') && !item.name.toLowerCase().includes('festive') && !item.name.toLowerCase().includes('clearance') && !item.name.toLowerCase().includes('membership') && !item.name.toLowerCase().includes('seasonal') && (
                              <div className="product-views mb-2">
                                <small className={`d-block mb-1 ${darkMode ? 'text-light' : 'text-muted'}`}>Product Views:</small>
                                <div className="d-flex gap-1 justify-content-center">
                                  {(item.views || [item.image, item.image, item.image]).slice(0, 3).map((view, viewIndex) => (
                                    <img 
                                      key={viewIndex}
                                      src={view} 
                                      alt={`View ${viewIndex + 1}`}
                                      className="rounded"
                                      style={{ 
                                        width: "40px", 
                                        height: "40px", 
                                        objectFit: "cover", 
                                        cursor: "pointer", 
                                        border: selectedViews[index] === viewIndex ? "2px solid #000" : "1px solid #ddd",
                                        opacity: selectedViews[index] === viewIndex ? "1" : "0.7",
                                        transform: selectedViews[index] === viewIndex ? "scale(1.1)" : "scale(1)",
                                        transition: "all 0.2s ease"
                                      }}
                                      onClick={() => handleViewChange(index, viewIndex)}
                                    />
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            <div className="text-center">
                              <small className="text-muted">Item #{item.id}</small>
                              {item.uniqueId && <small className="text-muted d-block">Variant: {item.name}</small>}
                            </div>
                          </div>
                        </div>
                        
                        <div className="col-md-6">
                          <div className="cart-item-details">
                            <h5 className={`card-title mb-2 ${darkMode ? 'text-white' : ''}`}>{item.name}</h5>
                            <p className={`mb-2 fw-bold ${darkMode ? 'text-info' : 'text-primary'}`}>Rs. {parseFloat(item.price) || 0}</p>
                            
                            <div className="product-meta mb-3">
                              <p className={`mb-1 ${darkMode ? 'text-light' : ''}`}><strong>Brand:</strong> {details.brand}</p>
                              <p className={`mb-1 ${darkMode ? 'text-light' : ''}`}><strong>Material:</strong> {details.material}</p>
                              {/* Size Selection */}
                              <div className="size-selection mb-2">
                                <small className={`d-block mb-1 text-center ${darkMode ? 'text-light' : 'text-muted'}`}>Select Size:</small>
                                <div className="d-flex gap-2 justify-content-center flex-wrap">
                                  {(item.name.toLowerCase().includes('shoe') || item.name.toLowerCase().includes('sneaker') || item.name.toLowerCase().includes('boot') || item.name.toLowerCase().includes('heel') || item.name.toLowerCase().includes('loafer')) 
                                    ? [6, 7, 8, 9, 10, 11].map((size) => (
                                        <button 
                                          key={size}
                                          className={`btn btn-sm ${selectedSizes[index] === size.toString() ? (darkMode ? 'btn-light' : 'btn-dark') : (darkMode ? 'btn-outline-light' : 'btn-outline-secondary')}`}
                                          style={{ 
                                            width: "35px", 
                                            height: "35px", 
                                            padding: "0",
                                            fontSize: "0.8rem",
                                            transform: selectedSizes[index] === size.toString() ? "scale(1.1)" : "scale(1)",
                                            transition: "all 0.2s ease",
                                            boxShadow: selectedSizes[index] === size.toString() ? "0 2px 4px rgba(0,0,0,0.2)" : "none"
                                          }}
                                          onClick={() => handleSizeChange(index, size.toString())}
                                        >
                                          {size}
                                        </button>
                                      ))
                                    : ['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                                        <button 
                                          key={size}
                                          className={`btn btn-sm ${selectedSizes[index] === size ? (darkMode ? 'btn-light' : 'btn-dark') : (darkMode ? 'btn-outline-light' : 'btn-outline-secondary')}`}
                                          style={{ 
                                            width: "35px", 
                                            height: "35px", 
                                            padding: "0",
                                            transform: selectedSizes[index] === size ? "scale(1.1)" : "scale(1)",
                                            transition: "all 0.2s ease",
                                            boxShadow: selectedSizes[index] === size ? "0 2px 4px rgba(0,0,0,0.2)" : "none"
                                          }}
                                          onClick={() => handleSizeChange(index, size)}
                                        >
                                          {size}
                                        </button>
                                      ))
                                  }
                                </div>
                              </div>
                              
                              <p className={`mb-1 ${darkMode ? 'text-light' : ''}`}><strong>Available Sizes:</strong> {details.size}</p>
                              <p className={`mb-2 fw-bold ${darkMode ? 'text-success' : 'text-success'}`}>Item Total: Rs. {itemTotal}</p>
                            </div>
                            
                            <div className="product-description mb-3">
                              <p className={`small mb-2 ${darkMode ? 'text-light' : 'text-muted'}`}>{details.description}</p>
                              <p className={`small ${darkMode ? 'text-light' : 'text-muted'}`}><strong>Care Instructions:</strong> {details.care}</p>
                            </div>
                            
                            <div className="d-flex align-items-center gap-3">
                              <div className="quantity-selector">
                                <label className={`form-label small mb-1 ${darkMode ? 'text-light' : ''}`}>Quantity:</label>
                                <div className="input-group" style={{ width: "120px" }}>
                                  <button 
                                    className={`btn ${darkMode ? 'btn-outline-light' : 'btn-outline-secondary'}`}
                                    onClick={() => updateQuantity(index, quantity - 1)}
                                    disabled={quantity <= 1}
                                  >
                                    -
                                  </button>
                                  <input
                                    type="number"
                                    className={`form-control text-center ${darkMode ? 'bg-dark text-light' : ''}`}
                                    value={quantity}
                                    onChange={(e) => updateQuantity(index, parseInt(e.target.value) || 1)}
                                    min="1"
                                    max="10"
                                  />
                                  <button 
                                    className={`btn ${darkMode ? 'btn-outline-light' : 'btn-outline-secondary'}`}
                                    onClick={() => updateQuantity(index, quantity + 1)}
                                    disabled={quantity >= 10}
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                              
                              <button 
                                className={`btn btn-sm mt-3 ${darkMode ? 'btn-outline-light' : 'btn-outline-danger'}`}
                                onClick={() => removeFromCart(index)}
                              >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <polyline points="3 6 5 6 21 6"></polyline>
                                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                </svg>
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                        
                        
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="col-md-4">
            <div className={`card position-sticky ${darkMode ? 'bg-dark border-light' : ''}`} style={{ top: "100px" }}>
              <div className={`card-body ${darkMode ? 'text-white' : ''}`}>
                <h5 className={`card-title mb-4 ${darkMode ? 'text-white' : ''}`}>Order Summary</h5>
                
                <div className="summary-details mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span className={darkMode ? 'text-light' : ''}>Subtotal ({cartItems.reduce((sum, _, index) => sum + (cartQuantities[index] || 1), 0)} items):</span>
                    <span className={darkMode ? 'text-light' : ''}>Rs. {calculateSubtotal()}</span>
                  </div>
                  
                  <div className="d-flex justify-content-between mb-2">
                    <span className={darkMode ? 'text-light' : ''}>Tax (18%):</span>
                    <span className={darkMode ? 'text-light' : ''}>Rs. {calculateTax()}</span>
                  </div>
                  
                  <div className="d-flex justify-content-between mb-2">
                    <span className={darkMode ? 'text-light' : ''}>Shipping:</span>
                    <span className={calculateShipping() === 0 ? (darkMode ? 'text-success fw-bold' : 'text-success') : (darkMode ? 'text-light' : '')}>
                      {calculateShipping() === 0 ? 'FREE' : `Rs. ${calculateShipping()}`}
                    </span>
                  </div>
                  
                                  </div>
                
                <hr />
                
                <div className="d-flex justify-content-between mb-4">
                  <strong className={darkMode ? 'text-white' : ''}>Total:</strong>
                  <strong className={`fs-4 ${darkMode ? 'text-warning' : 'text-danger'}`}>Rs. {calculateGrandTotal()}</strong>
                </div>

                <Link to="/checkout" className={`btn w-100 mb-3 btn-lg ${darkMode ? 'btn-warning' : 'btn-danger'}`}>
                  Proceed to Checkout
                </Link>
                
                <div className="security-badges">
                  <div className="d-flex align-items-center mb-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={darkMode ? "#4caf50" : "#4caf50"} strokeWidth="2" className="me-2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                    <small className={darkMode ? 'text-white' : 'text-muted'}>Secure Checkout</small>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={darkMode ? "#4caf50" : "#4caf50"} strokeWidth="2" className="me-2">
                      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                      <line x1="1" y1="10" x2="23" y2="10"></line>
                    </svg>
                    <small className={darkMode ? 'text-white' : 'text-muted'}>SSL Encrypted Payment</small>
                  </div>
                  <div className="d-flex align-items-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={darkMode ? "#4caf50" : "#4caf50"} strokeWidth="2" className="me-2">
                      <path d="M9 11l3 3L22 4"></path>
                      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                    </svg>
                    <small className={darkMode ? 'text-white' : 'text-muted'}>Authentic Products</small>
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
};

export default Cart;
