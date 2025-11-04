import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import Products from "./pages/Products/Products";
import Cart from "./pages/Cart/Cart";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  // Global state management for cart, favorites, and page navigation
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [currentPage, setCurrentPage] = useState("home"); // Simple routing

  // Function to add item to cart
  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  // Function to toggle favorite status
  const toggleFavorite = (productId) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter((id) => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  // Render different pages based on currentPage state
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <Home
            addToCart={addToCart}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case "products":
        return (
          <Products
            addToCart={addToCart}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
      case "cart":
        return <Cart cartItems={cartItems} setCartItems={setCartItems} />;
      case "about":
        return <About />;
      case "contact":
        return <Contact />;
      default:
        return (
          <Home
            addToCart={addToCart}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        );
    }
  };

  return (
    <div className="App">
      <Navbar cartItems={cartItems} setCurrentPage={setCurrentPage} />
      {renderPage()}
      <Footer />
    </div>
  );
}

export default App;
