import React from "react";
import "./ProductGrid.css";
import ProductCard from "../ProductCard/ProductCard";

const ProductGrid = ({ products, addToCart, favorites, toggleFavorite }) => {
  return (
    <section className="product-grid-section">
      <h3 className="product-grid-title">Featured Products</h3>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            isFavorite={favorites.includes(product.id)}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
