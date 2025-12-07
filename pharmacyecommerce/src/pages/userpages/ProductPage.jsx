import React from "react";
import "../../assets/userstyle/productpage.css";

const ProductPage = ({ product, onClose }) => {
  if (!product) return null;

const handleAddToCart = () => {
  const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
  const productId = product.id || product.name;
  const productExists = existingCart.find((item) => item.id === productId);

  
  if (productExists) {
    alert(`${product.name} is already in your cart.`);
    return;
  }

  // Add new item to localStorage
  const updatedCart = [...existingCart, { ...product, id: productId, quantity: 1 }];
  localStorage.setItem("cart", JSON.stringify(updatedCart));

  window.dispatchEvent(new Event("cartUpdated"));
};



  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <i className="bi bi-x-lg"></i>
        </button>

        <div className="product-layout">
          <div className="product-images">
            <img src={product.image || "https://via.placeholder.com/400"} alt={product.name} className="main-image" />
          </div>

          <div className="product-info">
            <h2>{product.name}</h2>
            <p className="brand">Brand: Example Brand</p>
            <h3 className="price">₱{product.price}</h3>

            <div className="variant-section">
              <label>Available Variants</label>
              <div className="variant-buttons">
                <button>Small</button>
                <button>Large</button>
              </div>
            </div>

            <div className="action-buttons">
              <button className="add-to-cart" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button className="back" onClick={onClose}>
                Go Back
              </button>
            </div>

            <div className="description">
              <h5>Product Details</h5>
              <p>{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
