import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/userstyle/productlanding.css";

const TrendingProducts = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const FEATURED_API = "https://sheetdb.io/api/v1/vxxagodl8x9iu";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(FEATURED_API);
        const data = await response.json();

        const normalize = (item) => ({
          id: item.id,
          name: item.name || item.Name,
          description: item.description || item.Description,
          price: item.price || item.Price,
          image: item.image || item.Image,
          mrp: item.mrp || item.MRP || null,
          isBestSeller:
            item.isBestSeller === true ||
            item.isBestSeller === "TRUE" ||
            item.IsBestSeller === "TRUE",
        });

        //  Filter only best seller products
        const featured = data.map(normalize).filter((p) => p.isBestSeller);
        setFeaturedProducts(featured);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleViewProduct = (product) => {
    navigate("/ProductPage", { state: { product } });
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
        <h2>TRENDING PRODUCTS</h2>
        <div className="underline"></div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : featuredProducts.length > 0 ? (
        <div className="slider-wrapper">
          <button className="arrow-btn left" onClick={() => scroll("left")}>
            ‹
          </button>

          <div className="products-scroll" ref={scrollRef}>
            {featuredProducts.map((product, index) => (
              <div className="product-box featured" key={index}>
                <div
                  className="product-content"
                  onClick={() => handleViewProduct(product)}
                >
                  <img
                    src={product.image || "https://via.placeholder.com/150"}
                    alt={product.name}
                  />
                  <div className="featured-badge"></div>
                  <p className="product-name">
                    {product.name?.length > 30
                      ? product.name.substring(0, 30) + "..."
                      : product.name}
                  </p>
                  <p className="product-price">₱{product.price}</p>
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
        <p>No trending products available.</p>
      )}
    </section>
  );
};

export default TrendingProducts;


