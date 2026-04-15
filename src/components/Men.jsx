import React, { useState, useEffect } from "react";
import "../assets/style/style.css";
import AOS from 'aos';
import 'aos/dist/aos.css';

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import Footer from './Footer';

// Import men's images
import m1 from "../assets/images/m1.avif";
import m2 from "../assets/images/m2.avif";
import m3 from "../assets/images/m3.avif";
import m4 from "../assets/images/m4.avif";
import m5 from "../assets/images/m5.avif";
import m6 from "../assets/images/m6.avif";
import m7 from "../assets/images/m7.avif";
import m8 from "../assets/images/m8.avif";
import m9 from "../assets/images/m9.avif";
import m10 from "../assets/images/m10.avif";
import m11 from "../assets/images/m11.avif";
import m12 from "../assets/images/m12.avif";

function Men({ darkMode, addToCart, addToWishlist }) {

  // Initialize AOS
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: false,
      offset: 50
    });
    // Refresh AOS on component updates
    AOS.refresh();
  }, []);

  // State for tracking added items
  const [addedItems, setAddedItems] = useState(new Set());
  const [wishlistedItems, setWishlistedItems] = useState(new Set());

  // Product Data
  const mensClothingData = [
    { id: 1, name: "Classic White Shirt", price: 1299, image: m1, colors: ["#FFFFFF", "#F5F5F5", "#E8E8E8", "#DCDCDC"], views: [m1, m2, m3] },
    { id: 2, name: "Denim Jeans", price: 2499, image: m2, colors: ["#1E90FF", "#4169E1", "#0000CD", "#00008B"], views: [m2, m3, m4] },
    { id: 3, name: "Sports T-Shirt", price: 899, image: m3, colors: ["#FF4500", "#FF6347", "#FF7F50", "#FA8072"], views: [m3, m4, m5] },
    { id: 4, name: "Formal Suit", price: 5999, image: m4, colors: ["#2F4F4F", "#000000", "#696969", "#708090"], views: [m4, m5, m6] },
    { id: 5, name: "Casual Shorts", price: 1099, image: m5, colors: ["#228B22", "#32CD32", "#90EE90", "#98FB98"], views: [m5, m6, m7] },
    { id: 6, name: "Polo Shirt", price: 1499, image: m6, colors: ["#4B0082", "#8A2BE2", "#9400D3", "#9932CC"], views: [m6, m7, m8] },
    { id: 7, name: "Leather Jacket", price: 4499, image: m7, colors: ["#8B4513", "#A0522D", "#D2691E", "#DEB887"], views: [m7, m8, m9] },
    { id: 8, name: "Business Shirt", price: 1799, image: m8, colors: ["#4682B4", "#1E90FF", "#00BFFF", "#87CEEB"], views: [m8, m9, m10] },
    { id: 9, name: "Track Pants", price: 1299, image: m9, colors: ["#000000", "#2F4F4F", "#696969", "#708090"], views: [m9, m10, m11] },
    { id: 10, name: "Hoodie", price: 1999, image: m10, colors: ["#800080", "#8B008B", "#9370DB", "#8A2BE2"], views: [m10, m11, m12] },
    { id: 11, name: "Formal Trousers", price: 2299, image: m11, colors: ["#4B0082", "#8A2BE2", "#9400D3", "#9932CC"], views: [m11, m12, m1] },
    { id: 12, name: "Summer Shorts", price: 999, image: m12, colors: ["#FFD700", "#FFA500", "#FF8C00", "#FF7F50"], views: [m12, m1, m2] }
  ];

  // Local add to cart function that calls parent
  const handleAddToCart = (product) => {
    addToCart(product);
    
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

  return (
    <>
      <div className="main-content">
        <div className="container mt-4">
          <h4 
            className="text-center mb-4"
            data-aos="fade-down"
            data-aos-duration="1000"
          >
            Men's Fashion 
          </h4>

          <div className="row g-4">
            {mensClothingData.map((product) => (
              <div className="col-lg-3 col-md-4 col-sm-6 mb-3" key={product.id}>
                <div className="card p-2 text-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid w-100"
                    style={{ height: "220px", objectFit: "cover", borderRadius: "8px" }}
                  />

                  <h6 className="mt-2 mb-1">{product.name}</h6>
                  <p className="mb-2">Rs. {product.price}</p>

                  <div>
                    <button
                      className={`btn me-2 ${addedItems.has(product.id) ? 'btn-success' : 'btn-dark'}`}
                      onClick={() => handleAddToCart(product)}
                      data-aos="zoom-in"
                      data-aos-delay="200"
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
                          Add to Cart
                        </>
                      )}
                    </button>

                    <button
                      className={`btn ${wishlistedItems.has(product.id) ? 'btn-danger' : 'btn-outline-danger'}`}
                      onClick={() => handleAddToWishlist(product)}
                      data-aos="zoom-in"
                      data-aos-delay="300"
                    >
                      {wishlistedItems.has(product.id) ? (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" className="me-1">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                          </svg>
                          Wishlisted!
                        </>
                      ) : (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-1">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                          </svg>
                          Wishlist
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

export default Men;