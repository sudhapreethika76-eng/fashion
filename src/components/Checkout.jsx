import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../assets/style/style.css';
import '../assets/style/checkout.css';
import Footer from './Footer';

const Checkout = ({ cartItems, darkMode, clearCart, cartQuantities }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    // Shipping Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
    
    // Billing Information
    billingFirstName: '',
    billingLastName: '',
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingZipCode: '',
    billingCountry: 'India',
    
    // Payment Information
    paymentMethod: 'card',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    
    // Delivery Options
    deliveryOption: 'standard',
    
    // Promo Code
    promoCode: '',
    discount: 0,
    
    // Order Notes
    orderNotes: '',
    
    // Terms
    acceptTerms: false,
    
    // Billing same as shipping
    sameAsShipping: true
  });

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  // Clear cart when user navigates away from success page
  useEffect(() => {
    const handleNavigation = () => {
      if (orderComplete) {
        clearCart();
      }
    };

    // Add event listener for navigation
    window.addEventListener('beforeunload', handleNavigation);
    
    return () => {
      window.removeEventListener('beforeunload', handleNavigation);
      if (orderComplete) {
        clearCart();
      }
    };
  }, [orderComplete, clearCart]);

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
    const baseShipping = calculateSubtotal() >= 2000 ? 0 : 99;
    
    if (formData.deliveryOption === 'express') {
      return 199;
    } else if (formData.deliveryOption === 'overnight') {
      return 299;
    }
    
    return baseShipping;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() + calculateShipping() - formData.discount;
  };

  const calculateDiscount = () => {
    return formData.discount;
  };

  const applyPromoCode = () => {
    const validPromos = {
      'SAVE10': 0.10,
      'FASHION20': 0.20,
      'WELCOME15': 0.15
    };
    
    if (promoApplied) {
      setPromoError('Promo code already applied');
      return;
    }
    
    const promo = validPromos[formData.promoCode.toUpperCase()];
    if (promo) {
      const discountAmount = Math.round(calculateSubtotal() * promo);
      setFormData(prev => ({ ...prev, discount: discountAmount }));
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code');
    }
  };

  const removePromoCode = () => {
    setFormData(prev => ({ ...prev, discount: 0, promoCode: '' }));
    setPromoApplied(false);
    setPromoError('');
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate shipping information
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/\s/g, ''))) newErrors.phone = 'Phone must be 10 digits';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
    else if (!/^\d{6}$/.test(formData.zipCode)) newErrors.zipCode = 'ZIP code must be 6 digits';

    // Validate payment information
    if (formData.paymentMethod === 'card') {
      if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
      else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) newErrors.cardNumber = 'Card number must be 16 digits';
      if (!formData.cardName.trim()) newErrors.cardName = 'Name on card is required';
      if (!formData.expiryDate.trim()) newErrors.expiryDate = 'Expiry date is required';
      else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiryDate)) newErrors.expiryDate = 'Invalid format (MM/YY)';
      if (!formData.cvv.trim()) newErrors.cvv = 'CVV is required';
      else if (!/^\d{3}$/.test(formData.cvv)) newErrors.cvv = 'CVV must be 3 digits';
    }
    
    // Validate terms acceptance
    if (!formData.acceptTerms) newErrors.acceptTerms = 'You must accept the terms and conditions';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s/g, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
    if (errors.cardNumber) {
      setErrors(prev => ({ ...prev, cardNumber: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Prevent duplicate orders
    if (orderPlaced) {
      return;
    }
    
    console.log('Form submitted:', formData);
    console.log('Cart items:', cartItems);
    
    if (!validateForm()) {
      console.log('Form validation failed:', errors);
      return;
    }

    console.log('Form validation passed, processing payment...');
    setIsProcessing(true);
    setOrderPlaced(true);

    // Simulate payment processing
    try {
      console.log('Starting payment processing...');
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Generate order number
      const orderNum = 'ORD' + Date.now();
      console.log('Order completed:', orderNum);
      setOrderNumber(orderNum);
      setOrderComplete(true);
      
      // Clear cart after a delay to show success page first
      setTimeout(() => {
        clearCart();
      }, 100);
      
      // Clear form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'India',
        billingFirstName: '',
        billingLastName: '',
        billingAddress: '',
        billingCity: '',
        billingState: '',
        billingZipCode: '',
        billingCountry: 'India',
        paymentMethod: 'card',
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
        deliveryOption: 'standard',
        promoCode: '',
        discount: 0,
        orderNotes: '',
        acceptTerms: false,
        sameAsShipping: true
      });
      setPromoApplied(false);
      setPromoError('');
      
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0 && !orderComplete) {
    return (
      <>
        <div className={`checkout-page ${darkMode ? 'dark' : 'light'}`}>
          <div className="container mt-4">
            <div className="text-center py-5">
            <div className="mb-4">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </div>
            <h2>Your Shopping Cart is Empty</h2>
            <p className="text-muted mb-3">Add some beautiful dresses to proceed with checkout</p>
            <div className="d-flex gap-3 justify-content-center">
              <Link to="/" className="btn btn-dark">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                Shop Now
              </Link>
              <Link to="/women" className="btn btn-outline-dark">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Browse Collection
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer darkMode={darkMode} />
    </>
  );
}

if (orderComplete) {
    return (
      <>
        <div className={`checkout-page ${darkMode ? 'dark' : 'light'}`}>
          <div className="container mt-4">
            <div className="order-success text-center">
            <div className="success-icon mb-4">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#4caf50" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h2 className="text-success mb-3">Order Placed Successfully!</h2>
            <p className="mb-2">Thank you for your purchase</p>
            <p className="mb-4"><strong>Order Number: {orderNumber}</strong></p>
            <p className="mb-4">You will receive a confirmation email shortly</p>
            <Link to="/" className="btn btn-dark">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
      <Footer darkMode={darkMode} />
    </>
  );
}

  return (
      <div className={`checkout-page ${darkMode ? 'dark' : 'light'}`}>
        <div className="checkout-header">
          <div className="container">
            <h3 className="text-center">Finish Your Order</h3>
          </div>
        </div>
        <div className="checkout-main">
          <div className="container">
            <div className="row">
          {/* Checkout Form */}
          <div className="col-md-8 col-lg-8 mb-4 mb-md-0 checkout-form-container">
            <form onSubmit={handleSubmit}>
              {/* Shipping Information */}
              <div className="card mb-4">
                <div className="card-body">
                  <h6 className="card-title mb-4">Shipping Information</h6>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">First Name *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                      />
                      {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Last Name *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                      />
                      {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email *</label>
                      <input
                        type="email"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                    
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Phone *</label>
                      <input
                        type="tel"
                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="1234567890"
                      />
                      {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Address *</label>
                    <input
                      type="text"
                      className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                    />
                    {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                  </div>

                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label className="form-label">City *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                      />
                      {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                    </div>
                    
                    <div className="col-md-4 mb-3">
                      <label className="form-label">State *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.state ? 'is-invalid' : ''}`}
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                      />
                      {errors.state && <div className="invalid-feedback">{errors.state}</div>}
                    </div>
                    
                    <div className="col-md-4 mb-3">
                      <label className="form-label">ZIP Code *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.zipCode ? 'is-invalid' : ''}`}
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        placeholder="123456"
                      />
                      {errors.zipCode && <div className="invalid-feedback">{errors.zipCode}</div>}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Country</label>
                    <select className="form-control" name="country" value={formData.country} onChange={handleInputChange}>
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Delivery Options */}
              <div className="card mb-4">
                <div className="card-body">
                  <h5 className="card-title mb-4">Delivery Options</h5>
                  
                  <div className="delivery-options">
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="deliveryOption"
                        id="standard"
                        value="standard"
                        checked={formData.deliveryOption === 'standard'}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="standard">
                        <strong>Standard Delivery</strong> - 5-7 business days
                        <div className="text-muted small">Free on orders above ₹2000</div>
                      </label>
                    </div>
                    
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="deliveryOption"
                        id="express"
                        value="express"
                        checked={formData.deliveryOption === 'express'}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="express">
                        <strong>Express Delivery</strong> - 2-3 business days
                        <div className="text-muted small">₹199</div>
                      </label>
                    </div>
                    
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="deliveryOption"
                        id="overnight"
                        value="overnight"
                        checked={formData.deliveryOption === 'overnight'}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label" htmlFor="overnight">
                        <strong>Overnight Delivery</strong> - Next business day
                        <div className="text-muted small">₹299</div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="card mb-4">
                <div className="card-body">
                  <h5 className="card-title mb-4">Payment Method</h5>
                  
                  <div className="payment-methods mb-4">
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="paymentMethod"
                        id="card"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label d-flex align-items-center" htmlFor="card">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                          <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                          <line x1="1" y1="10" x2="23" y2="10"></line>
                        </svg>
                        Credit/Debit Card
                      </label>
                    </div>
                    
                    <div className="form-check mb-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="paymentMethod"
                        id="cod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label d-flex align-items-center" htmlFor="cod">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="M12 6v6l4 2"></path>
                        </svg>
                        Cash on Delivery
                      </label>
                    </div>
                  </div>

                  {formData.paymentMethod === 'card' && (
                    <>
                      <div className="mb-3">
                        <label className="form-label">Card Number *</label>
                        <input
                          type="text"
                          className={`form-control ${errors.cardNumber ? 'is-invalid' : ''}`}
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="1234 5678 9012 3456"
                          maxLength="19"
                        />
                        {errors.cardNumber && <div className="invalid-feedback">{errors.cardNumber}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Name on Card *</label>
                        <input
                          type="text"
                          className={`form-control ${errors.cardName ? 'is-invalid' : ''}`}
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleInputChange}
                        />
                        {errors.cardName && <div className="invalid-feedback">{errors.cardName}</div>}
                      </div>

                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Expiry Date *</label>
                          <input
                            type="text"
                            className={`form-control ${errors.expiryDate ? 'is-invalid' : ''}`}
                            name="expiryDate"
                            value={formData.expiryDate}
                            onChange={handleInputChange}
                            placeholder="MM/YY"
                            maxLength="5"
                          />
                          {errors.expiryDate && <div className="invalid-feedback">{errors.expiryDate}</div>}
                        </div>
                        
                        <div className="col-md-6 mb-3">
                          <label className="form-label">CVV *</label>
                          <input
                            type="text"
                            className={`form-control ${errors.cvv ? 'is-invalid' : ''}`}
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleInputChange}
                            placeholder="123"
                            maxLength="3"
                          />
                          {errors.cvv && <div className="invalid-feedback">{errors.cvv}</div>}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              

              {/* Order Notes */}
              <div className="card mb-4">
                <div className="card-body">
                  <h5 className="card-title mb-3">Order Notes (Optional)</h5>
                  <textarea
                    className="form-control"
                    name="orderNotes"
                    value={formData.orderNotes}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="Special instructions for delivery..."
                  ></textarea>
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="card mb-4">
                <div className="card-body">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="acceptTerms"
                      id="acceptTerms"
                      checked={formData.acceptTerms}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="acceptTerms">
                      I agree to the <a href="#" className="text-primary">Terms and Conditions</a> and <a href="#" className="text-primary">Privacy Policy</a>. 
                      I understand that this order is subject to the return policy and that my payment information is secure.
                    </label>
                  </div>
                  {errors.acceptTerms && <div className="text-danger small mt-2">{errors.acceptTerms}</div>}
                </div>
              </div>

              <div className="d-flex gap-2">
                <Link to="/cart" className="btn btn-outline-dark">
                  Back to Cart
                </Link>
                <button
                  type="submit"
                  className="btn btn-danger flex-fill"
                  disabled={isProcessing || orderPlaced}
                >
                  {isProcessing ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Processing...
                    </>
                  ) : orderPlaced ? (
                    'Order Placed'
                  ) : (
                    'Place Order'
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="col-md-4 col-lg-4">
            <div className="card order-summary-sticky">
              <div className="card-body pb-4">
                <h5 className="card-title mb-4">Order Summary</h5>
                
                <hr />
                
                {/* Items List */}
                <div className="order-items mb-3">
                  {cartItems.map((item, index) => {
                    const quantity = cartQuantities[index] || 1;
                    const price = parseFloat(item.price) || 0;
                    const itemTotal = price * quantity;
                    return (
                      <div key={index} className="d-flex justify-content-between align-items-center mb-2">
                        <div className="d-flex align-items-center">
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{ width: "40px", height: "40px", objectFit: "cover", marginRight: "10px" }}
                            className="rounded"
                          />
                          <div>
                            <small className="d-block">{item.name}</small>
                            <small className="text-muted">Qty: {quantity}</small>
                          </div>
                        </div>
                        <span className="fw-bold">Rs. {itemTotal}</span>
                      </div>
                    );
                  })}
                </div>

                <hr />
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal ({cartItems.reduce((sum, _, index) => sum + (cartQuantities[index] || 1), 0)} items):</span>
                  <span>Rs. {calculateSubtotal()}</span>
                </div>
                {formData.discount > 0 && (
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-success">Discount:</span>
                    <span className="text-success">-Rs. {formData.discount}</span>
                  </div>
                )}
                <div className="d-flex justify-content-between mb-2">
                  <span>Tax (18%):</span>
                  <span>Rs. {calculateTax()}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping ({formData.deliveryOption === 'standard' ? 'Standard' : formData.deliveryOption === 'express' ? 'Express' : 'Overnight'}):</span>
                  <span>{calculateShipping() === 0 ? 'FREE' : `Rs. ${calculateShipping()}`}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-3">
                  <strong>Total:</strong>
                  <strong className="text-danger fs-4">Rs. {calculateTotal()}</strong>
                </div>
              </div>
            </div>
          </div>
            </div>
          </div>
        </div>
      <Footer darkMode={darkMode} />
    </div>
  );
};

export default Checkout;
