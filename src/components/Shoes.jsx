import React, { useState, useEffect } from "react";
import "../assets/style/style.css";
import AOS from 'aos';
import 'aos/dist/aos.css';

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import Footer from './Footer';

// ✅ Import images (IMPORTANT)
import image1 from "../assets/images/s1.avif";
import image2 from "../assets/images/s2.avif";
import image3 from "../assets/images/s3.avif";
import image4 from "../assets/images/s4.avif";
import image5 from "../assets/images/s5.avif";
import image6 from "../assets/images/s6.avif";
import image7 from "../assets/images/s7.avif";
import image8 from "../assets/images/s8.avif";
import image9 from "../assets/images/s9.avif";
import image10 from "../assets/images/s10.avif";
import image11 from "../assets/images/s11.avif";
import image12 from "../assets/images/s12.avif";

function Shoes({ darkMode, addToCart, addToWishlist }) {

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
  const shoesData = [
    { id: 1, name: "Running Sports Shoes", price: 2999, image: image1, colors: ["#FF0000", "#000000", "#0000FF", "#FFFFFF"], views: [image1, image2, image3] },
    { id: 2, name: "Formal Leather Shoes", price: 4499, image: image2, colors: ["#FF6347", "#FF4500", "#FF7F50", "#FA8072"], views: [image2, image3, image4] },
    { id: 3, name: "Casual Sneakers", price: 1999, image: image3, colors: ["#8B4513", "#A0522D", "#D2691E", "#DEB887"], views: [image3, image4, image5] },
    { id: 4, name: "High-Top Basketball Shoes", price: 3499, image: image4, colors: ["#000000", "#2F4F4F", "#696969", "#708090"], views: [image4, image5, image6] },
    { id: 5, name: "Loafers for Men", price: 2499, image: image5, colors: ["#808080", "#A9A9A9", "#D3D3D3", "#F5F5F5"], views: [image5, image6, image7] },
    { id: 6, name: "Women's Heels", price: 2799, image: image6, colors: ["#008000", "#228B22", "#32CD32", "#90EE90"], views: [image6, image7, image8] },
    { id: 7, name: "Hiking Boots", price: 3999, image: image7, colors: ["#FF8C00", "#FFA500", "#FFD700", "#FFFF00"], views: [image7, image8, image9] },
    { id: 8, name: "Canvas Shoes", price: 1599, image: image8, colors: ["#4B0082", "#8A2BE2", "#9400D3", "#9932CC"], views: [image8, image9, image10] },
    { id: 9, name: "Party Wear Shoes", price: 3299, image: image9, colors: ["#8B4513", "#A0522D", "#D2691E", "#654321"], views: [image9, image10, image1] },
    { id: 10, name: "Walking Shoes", price: 2299, image: image10, colors: ["#2F4F4F", "#000080", "#191970", "#00008B"], views: [image10, image1, image2] },
    { id: 11, name: "Athletic Training Shoes", price: 2899, image: image11, colors: ["#FF69B4", "#FFC0CB", "#DC143C", "#FF0033"], views: [image11, image12, image1] },
    { id: 12, name: "Slip-On Shoes", price: 1799, image: image12, colors: ["#C71585", "#DA70D6", "#FFC5C5", "#FFB6C1"], views: [image12, image1, image2] }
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
          Latest Sneakers
        </h4>

        <div className="row g-4">
          {shoesData.map((product) => (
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

export default Shoes;
