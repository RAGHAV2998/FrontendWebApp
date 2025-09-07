import React, { useState } from "react";
import { Link } from "react-router-dom";
import chemicals from "./CategoryChemical.json"; // Import JSON
import "./Layout.css";

const Layout = ({ isLoggedIn, onDrugSelect, selectedDrug, children }) => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");

  // Handle category change
  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setSelectedProduct(""); // Reset product when category changes
  };

  // Handle product change
  const handleProductChange = (e) => {
    const product = e.target.value;
    setSelectedProduct(product);
    onDrugSelect(product); // Pass selected product to parent
  };

  return (
    <div className="layout">
      {/* Header */}
      <header className="layout-header">
        <h1>Aavyooh</h1>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </nav>

        {isLoggedIn && (
          <div className="dropdowns">
            {/* Category Dropdown */}
            <div className="dropdown">
              <label htmlFor="categorySelect">Category: </label>
              <select
                id="categorySelect"
                value={selectedCategory}
                onChange={handleCategoryChange}
              >
                <option value="" disabled>Select a category</option>
                {Object.keys(chemicals).map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Product Dropdown */}
            {selectedCategory && (
              <div className="dropdown">
                <label htmlFor="productSelect">Products: </label>
                <select
                  id="productSelect"
                  value={selectedProduct}
                  onChange={handleProductChange}
                >
                  <option value="" disabled>Select a product</option>
                  {chemicals[selectedCategory].map((product) => (
                    <option key={product} value={product}>
                      {product}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Content */}
      <main className="layout-content">{children}</main>

      {/* Footer */}
      <footer className="layout-footer">
        <p>© 2025 Aavyooh. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;