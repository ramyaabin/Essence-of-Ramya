import React from "react";
import "./ProductCard.css";
import { Heart, Star } from "lucide-react";

const ProductCard = ({ product, addToCart, isFavorite, toggleFavorite }) => {
  return (
    <div className="product-card">
      {/* Product Image Container */}
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(product.id)}
          className="favorite-button"
        >
          <Heart className={`heart-icon ${isFavorite ? "filled" : ""}`} />
        </button>
      </div>

      {/* Product Details */}
      <div className="product-details">
        <div className="product-header">
          <span className="product-category">{product.category}</span>
          <div className="product-rating">
            <Star className="star-icon" />
            <span>{product.rating}</span>
          </div>
        </div>

        <h4 className="product-name">{product.name}</h4>
        <p className="product-description">{product.description}</p>

        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button
            onClick={() => addToCart(product)}
            className="add-to-cart-button"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
