import React, { useEffect, useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import "../../assets/userstyle/ProductCategory.css";
import ProductPage from "./ProductPage";

const ProductPerCategory = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const location = useLocation();

  const API_URL = "https://sheetdb.io/api/v1/vxxagodl8x9iu";

  const handleCategoryChange = useCallback(
    (category, sourceData = products) => {
      setSelectedCategory(category);
      setShowDropdown(false);

      if (!category || category === "all") {
        setFilteredProducts(sourceData);
      } else {
        const normalize = (str) => str.replace(/[\s&]/g, "").toLowerCase();
        const normalizedCategory = normalize(category);

        const filtered = sourceData.filter(
          (item) =>
            item.category &&
            normalize(item.category) === normalizedCategory
        );

        setFilteredProducts(filtered);
      }
    },
    [products]
  );

  //Fetch data and handle passed category
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);

        const passedCategory = location.state?.category;
        if (passedCategory) {
          handleCategoryChange(passedCategory, data);
        }
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, [location.state, handleCategoryChange]);

  //Search filtering
  const handleSearchChange = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchTerm(query);

    const filtered = products.filter((item) =>
      item.name.toLowerCase().includes(query)
    );
    setFilteredProducts(filtered);
  };

  //Modal 
  const handleViewProduct = (product) => setSelectedProduct(product);
  const handleCloseModal = () => setSelectedProduct(null);

  if (loading) return <p>Loading products...</p>;

  return (
    <>
      <section className="catalog-container">
        <h2 className="catalog-title">Available Products</h2>

        <div className="catalog-controls">
          {/*Search */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Search among 100+ products"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <i className="bi bi-search"></i>
          </div>

          {/*Category*/}
          <div className="category-dropdown">
            <div
              className="dropdown-header"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              {selectedCategory || "See All..."}
              <i
                className={`bi ${
                  showDropdown ? "bi-chevron-up" : "bi-chevron-down"
                }`}
              ></i>
            </div>

            {showDropdown && (
              <ul className="dropdown-list">
                {[
                  "all",
                  "Vitamins",
                  "Supplements",
                  "Oils",
                  "Baby & Mothercare",
                  "Herbs",
                  "Medical Devices",
                  "Personal Care",
                ].map((category) => (
                  <li
                    key={category}
                    className={`dropdown-item ${
                      selectedCategory === category ? "active" : ""
                    }`}
                    onClick={() => handleCategoryChange(category)}
                  >
                    {category === "all" ? "See All..." : category}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid-container">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="card">
                <div
                  className="card-image"
                  onClick={() => handleViewProduct(product)}
                >
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-description">{product.description}</p>
                  <div className="price-container">
                    <span className="price">₱{product.price}</span>
                    {product.oldPrice && (
                      <span className="old-price">₱{product.oldPrice}</span>
                    )}
                  </div>
                  <div className="card-footer">
                    <button
                      className="add-to-cart"
                      onClick={() => handleViewProduct(product)}
                    >
                      <i className="bi bi-cart"></i>
                      <span>View Product</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-products">No matching products found.</p>
          )}
        </div>
      </section>

      {/*Product Modal */}
      {selectedProduct && (
        <ProductPage product={selectedProduct} onClose={handleCloseModal} />
      )}
    </>
  );
};

export default ProductPerCategory;
