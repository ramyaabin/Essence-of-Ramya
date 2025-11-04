import React, { useState } from "react";
import "./Products.css";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import CategoryFilter from "../../components/CategoryFilter/CategoryFilter";

const Products = ({ addToCart, favorites, toggleFavorite }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Product data array (same as Home page)
  const products = [
    {
      id: 1,
      name: "Radiant Glow Serum",
      category: "Skincare",
      price: 45.99,
      image:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
      rating: 4.8,
      description: "Vitamin C infused brightening serum",
    },
    {
      id: 2,
      name: "Velvet Matte Lipstick",
      category: "Makeup",
      price: 22.99,
      image:
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
      rating: 4.9,
      description: "Long-lasting matte finish",
    },
    {
      id: 3,
      name: "Hydrating Face Mask",
      category: "Skincare",
      price: 18.99,
      image:
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop",
      rating: 4.7,
      description: "Deep moisture therapy",
    },
    {
      id: 4,
      name: "Lash Volume Mascara",
      category: "Makeup",
      price: 28.99,
      image:
        "https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=400&h=400&fit=crop",
      rating: 4.6,
      description: "Dramatic volume and length",
    },
    {
      id: 5,
      name: "Rose Gold Eyeshadow Palette",
      category: "Makeup",
      price: 52.99,
      image:
        "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&h=400&fit=crop",

      rating: 4.9,
      description: "12 stunning shades",
    },
    {
      id: 6,
      name: "Anti-Aging Night Cream",
      category: "Skincare",
      price: 64.99,
      image:
        "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
      rating: 4.8,
      description: "Retinol enriched formula",
    },
  ];

  // Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="products-page">
      {/* Page Header */}
      <div className="products-header">
        <h1 className="products-title">Our Products</h1>
        <p className="products-subtitle">
          Discover our curated collection of premium beauty products
        </p>
      </div>

      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <ProductGrid
        products={filteredProducts}
        addToCart={addToCart}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
    </div>
  );
};

export default Products;
