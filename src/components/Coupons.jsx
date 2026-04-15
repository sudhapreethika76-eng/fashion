import React, { useState, useEffect } from "react";
import "../assets/style/style.css";
import AOS from 'aos';
import 'aos/dist/aos.css';

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import Footer from './Footer';

// ✅ Import images from Women, Men, and Shoes categories
import image1 from "../assets/images/i1.avif";
import image2 from "../assets/images/s1.avif";
import image3 from "../assets/images/m1.avif";
import image4 from "../assets/images/i2.avif";
import image5 from "../assets/images/s2.avif";
import image6 from "../assets/images/m2.avif";
import image7 from "../assets/images/i3.avif";
import image8 from "../assets/images/s3.avif";
import image9 from "../assets/images/m3.avif";
import image10 from "../assets/images/i4.avif";

function Coupons({ darkMode, addToCart, addToWishlist }) {

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      offset: 100
    });
  }, []);

  // State for tracking added items
  const [addedItems, setAddedItems] = useState(new Set());
  const [wishlistedItems, setWishlistedItems] = useState(new Set());

  // Coupon Data
  const couponsData = [
    { id: 1, name: "Flat 50% Off", price: "Rs. 999", amount: "Save Rs. 500", image: image1, discount: "50%",   },
    { id: 2, name: "Buy 2 Get 1 Free", price: "On Selected Items", amount: "Save Rs. 300", image: image2, discount: "30%",   },
    { id: 3, name: "Extra 20% Off", price: "On First Order", amount: "Save Rs. 400", image: image3, discount: "20%",   },
    { id: 4, name: "Weekend Special", price: "Rs. 1499", amount: "Save Rs. 600", image: image4, discount: "40%",   },
    { id: 5, name: "Flash Sale", price: "Today Only", amount: "Save Rs. 1200", image: image5, discount: "60%",  },
    { id: 6, name: "Student Discount", price: "Valid ID Required", amount: "Save Rs. 375", image: image6, discount: "25%",  },
    { id: 7, name: "Festive Offer", price: "Rs. 1999", amount: "Save Rs. 900", image: image7, discount: "45%",  },
    { id: 8, name: "Clearance Sale", price: "Up to 70% Off", amount: "Save Rs. 1400", image: image8, discount: "70%",  },
    { id: 9, name: "Membership Deal", price: "Exclusive Members", amount: "Save Rs. 600", image: image9, discount: "30%",  },
    { id: 10, name: "Seasonal Sale", price: "Limited Time", amount: "Save Rs. 700", image: image10, discount: "35%",  }
  ];

  // Local add to cart function that calls parent
  const handleAddToCart = (product) => {
    // Create a proper product object for cart with price
    const cartProduct = {
      ...product,
      price: product.amount.includes('Save') ? product.amount.replace('Save Rs. ', '') : 500, // Extract numeric value or use default
      name: product.name,
      image: product.image,
      id: product.id
    };
    
    addToCart(cartProduct);
    
    // Add to added items set for visual feedback
    setAddedItems(prev => new Set(prev).add(product.id));
    
    // Remove from added items after 2 seconds
    setTimeout(() => {
      setAddedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 2000);
  };

  // Local add to wishlist function that calls parent
  const handleAddToWishlist = (product) => {
    addToWishlist(product);
    
    // Add to wishlisted items set for visual feedback
    setWishlistedItems(prev => new Set(prev).add(product.id));
    
    // Remove from wishlisted items after 2 seconds
    setTimeout(() => {
      setWishlistedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 2000);
  };

  // View Details
  const viewDetails = (product) => {
    alert("Coupon Code: " + product.code + "\n" + product.name + "\n" + product.price);
  };

  return (
    <>
      <div className="main-content">
        <div className="container mt-4">
        <h4 
          className="text-center mb-4"
          data-aos="fade-down"
          data-aos-duration="1000"
        >
          Exclusive Coupons & Deals
        </h4>

        <div className="row g-4">
          {couponsData.map((product, index) => (
            <div className="col-lg-3 col-md-4 col-sm-6 mb-3" key={product.id}>
              <div 
                className="card p-2 text-center"
                data-aos={index % 3 === 0 ? 'fade-up' : index % 3 === 1 ? 'fade-right' : 'fade-left'}
                data-aos-delay={index * 100}
                data-aos-duration="800"
              >
                <div className="position-relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid w-100"
                    style={{ height: "220px", objectFit: "cover", borderRadius: "8px" }}
                  />
                  <div 
                    className="position-absolute top-0 start-0 bg-dark text-white p-2 m-2 rounded"
                    style={{ fontSize: "0.8rem", fontWeight: "bold" }}
                    data-aos="zoom-in"
                    data-aos-delay={(index * 100) + 200}
                  >
                    {product.amount || 'Save Rs. 0'}
                  </div>
                </div>

                <h6 
                  className="mt-2 mb-1"
                  data-aos="fade-up"
                  data-aos-delay={(index * 100) + 300}
                >
                  {product.name}
                </h6>
                <p 
                  className="mb-1 text-muted small"
                  data-aos="fade-up"
                  data-aos-delay={(index * 100) + 400}
                >
                  {product.price}
                </p>
                <p 
                  className="mb-1 fw-bold text-primary"
                  data-aos="fade-up"
                  data-aos-delay={(index * 100) + 500}
                >
                  {product.amount || 'Save Rs. 0'}
                </p>
                <p 
                  className="mb-2 fw-bold text-success"
                  data-aos="fade-up"
                  data-aos-delay={(index * 100) + 600}
                >
                  {product.discount} OFF
                </p>

                <div className="mt-3">
                  <button
                    className={`btn me-2 ${addedItems.has(product.id) ? 'btn-success' : 'btn-dark'}`}
                    onClick={() => handleAddToCart(product)}
                    data-aos="flip-left"
                    data-aos-delay={(index * 100) + 700}
                    data-aos-anchor-placement="center-bottom"
                  >
                    {addedItems.has(product.id) ? (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-1">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Added!
                      </>
                    ) : (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-1">
                          <circle cx="9" cy="21" r="1"></circle>
                          <circle cx="20" cy="21" r="1"></circle>
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        Grab Deal
                      </>
                    )}
                  </button>

                  <button
                    className={`btn ${wishlistedItems.has(product.id) ? 'btn-danger' : 'btn-outline-danger'}`}
                    onClick={() => handleAddToWishlist(product)}
                    data-aos="flip-right"
                    data-aos-delay={(index * 100) + 800}
                    data-aos-anchor-placement="center-bottom"
                  >
                    {wishlistedItems.has(product.id) ? (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" className="me-1">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        Saved!
                      </>
                    ) : (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-1">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        Save
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
      <Footer darkMode={darkMode} />
    </>
  );
}

export default Coupons;
