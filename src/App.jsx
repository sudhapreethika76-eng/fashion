import React, { useState, useEffect } from 'react';
import './App.css';
import './assets/style/global.css';
import Women from './components/Women';
import Men from './components/Men';
import Shoes from './components/Shoes';
import Coupons from './components/Coupons';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import Checkout from './components/Checkout';

import { HashRouter, Routes, Route } from 'react-router-dom';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [cartQuantities, setCartQuantities] = useState({});

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme === 'true') {
      setDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode);
    
    if (newDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  const addToCart = (product) => {
    // Create a unique identifier for each product variant
    const uniqueId = `${product.id}_${product.name}_${Date.now()}`;
    const productWithUniqueId = { ...product, uniqueId };
    setCartItems([...cartItems, productWithUniqueId]);
  };

  const addToWishlist = (product) => {
    if (!wishlistItems.find(item => item.id === product.id)) {
      setWishlistItems([...wishlistItems, product]);
    }
  };

  const removeFromWishlist = (index) => {
    setWishlistItems(wishlistItems.filter((item, i) => i !== index));
  };

  const removeFromCart = (index) => {
    setCartItems(cartItems.filter((item, i) => i !== index));
    const newQuantities = { ...cartQuantities };
    delete newQuantities[index];
    setCartQuantities(newQuantities);
  };

  const clearCart = () => {
    setCartItems([]);
    setCartQuantities({});
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <HashRouter>
        <Navbar 
          cartCount={cartItems.length} 
          wishlistCount={wishlistItems.length}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <Routes>
          <Route path="/" element={<Men darkMode={darkMode} addToCart={addToCart} addToWishlist={addToWishlist} />} />
          <Route path="/women" element={<Women darkMode={darkMode} addToCart={addToCart} addToWishlist={addToWishlist} />} />
          <Route path="/men" element={<Men darkMode={darkMode} addToCart={addToCart} addToWishlist={addToWishlist} />} />
          <Route path="/shoes" element={<Shoes darkMode={darkMode} addToCart={addToCart} addToWishlist={addToWishlist} />} />
          <Route path="/coupons" element={<Coupons darkMode={darkMode} addToCart={addToCart} addToWishlist={addToWishlist} />} />
          <Route path="/cart" element={<Cart darkMode={darkMode} cartItems={cartItems} removeFromCart={removeFromCart} cartQuantities={cartQuantities} setCartQuantities={setCartQuantities} />} />
          <Route path="/wishlist" element={<Wishlist darkMode={darkMode} wishlistItems={wishlistItems} removeFromWishlist={removeFromWishlist} addToCart={addToCart} />} />
          <Route path="/checkout" element={<Checkout darkMode={darkMode} cartItems={cartItems} cartQuantities={cartQuantities} clearCart={clearCart} />} />
        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
