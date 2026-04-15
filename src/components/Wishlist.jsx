import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';

const Wishlist = ({ wishlistItems, darkMode, removeFromWishlist, addToCart }) => {
  const [addedItems, setAddedItems] = useState(new Set());

  const handleAddToCart = (item) => {
    addToCart(item);
    
    // Add to added items set for visual feedback
    setAddedItems(prev => new Set(prev).add(item.id));
    
    // Remove from added items after 2 seconds
    setTimeout(() => {
      setAddedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(item.id);
        return newSet;
      });
    }, 2000);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className={`wishlist-page ${darkMode ? 'dark' : 'light'}`}>
        <div className="main-content">
          <div className="container mt-5 pt-5">
            <div className="empty-wishlist text-center py-5">
              <div className="mb-4">
                <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </div>
              <h5 className="mb-3">Your Wishlist is Empty</h5>
              <p className="text-muted mb-4">Add some beautiful dresses to your wishlist!</p>
              <div className="d-flex gap-3 justify-content-center">
                <Link to="/" className="btn btn-dark btn-lg">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12"></polyline>
                  </svg>
                  Shop Now
                </Link>
                <Link to="/women" className="btn btn-outline-dark btn-lg">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                  Browse Collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`wishlist-page ${darkMode ? 'dark' : 'light'}`}>
      <div className="main-content">
        <div className="container mt-5 pt-4">
          <h3 className="text-center mb-4">My Wishlist ({wishlistItems.length} items)</h3>
        
        <div className="row">
          {wishlistItems.map((item, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card wishlist-card">
                <img 
                    src={item.image} 
                    alt={item.name}
                    className="card-img-top"
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">
                    <span className="text-danger fw-bold">Rs. {item.price}</span>
                  </p>
                  <p className="card-text">
                    <small className="text-muted">
                      Premium quality fabric with elegant design
                    </small>
                  </p>
                  <div className="d-flex gap-2">
                    <button 
                      className={`btn flex-fill ${addedItems.has(item.id) ? 'btn-success' : 'btn-dark'}`}
                      onClick={() => handleAddToCart(item)}
                    >
                      {addedItems.has(item.id) ? (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-1">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                          Added!
                        </>
                      ) : (
                        'Add to Cart'
                      )}
                    </button>
                    <button 
                      className="btn btn-outline-danger"
                      onClick={() => removeFromWishlist(index)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
