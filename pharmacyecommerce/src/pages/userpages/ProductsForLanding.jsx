import React, { useEffect, useState, useRef } from "react";
import "../../assets/userstyle/productlanding.css";
import ProductPage from "./ProductPage";

const ProductsLanding = ({ title = "WHAT’S NEW!", apiUrl }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const FEATURED_API =
    apiUrl || "https://sheetdb.io/api/v1/vxxagodl8x9iu";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(FEATURED_API);
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [FEATURED_API]);

  const handleViewProduct = (product) => {
   setSelectedProduct(product);
  };

    const handleCloseModal = () => {
    setSelectedProduct(null);
  };


  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="new-launches-section">
      <div className="section-header">
        <h2>{title}</h2>
        <div className="underline"></div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : products.length > 0 ? (
        <div className="slider-wrapper">
          <button className="arrow-btn left" onClick={() => scroll("left")}>
            ‹
          </button>

          <div className="products-scroll" ref={scrollRef}>
            {products.map((product) => (
              <div className="product-box" key={product.id}>
                <div
                  className="product-content"
                  onClick={() => handleViewProduct(product)}
                >
                  <img
                    src={product.image || "https://via.placeholder.com/150"}
                    alt={product.name}
                  />
                  <p className="product-name">
                    {product.name?.length > 30
                      ? product.name.substring(0, 30) + "..."
                      : product.name}
                  </p>
                  <p className="product-price">PHP {product.price}</p>
                </div>
                <button
                  className="add-to-bag"
                  onClick={() => handleViewProduct(product)}
                >
                  🛍 ADD TO BAG
                </button>
              </div>
            ))}
          </div>

          <button className="arrow-btn right" onClick={() => scroll("right")}>
            ›
          </button>
        </div>
      ) : (
        <p>No products found.</p>
      )}

      {/* MODAL */}
      {selectedProduct && (
        <ProductPage
          product={selectedProduct}
          onClose={handleCloseModal}
        />
      )}

    </section>
  );
};

export default ProductsLanding;
