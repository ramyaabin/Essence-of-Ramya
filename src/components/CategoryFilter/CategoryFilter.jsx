import React from "react";
import "./CategoryFilter.css";

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  const categories = ["All", "Skincare", "Makeup"];

  return (
    <section className="category-filter">
      <div className="category-buttons">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`category-btn ${
              selectedCategory === category ? "active" : ""
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategoryFilter;
