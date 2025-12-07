import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../assets/userstyle/cart.css";
import emptycart from "../../assets/images/emptycart.png";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const updateLocalStorage = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleRemove = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    updateLocalStorage(updatedCart);
  };

  const handleIncrease = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
    );
    updateLocalStorage(updatedCart);
  };

  const handleDecrease = (id) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        const newQty = (item.quantity || 1) - 1;
        return { ...item, quantity: newQty > 0 ? newQty : 1 };
      }
      return item;
    });
    updateLocalStorage(updatedCart);
  };

  const total = cart.reduce(
    (sum, item) => sum + parseFloat(item.price || 0) * (item.quantity || 1),
    0
  );

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert(" Your cart is empty!");
      return;
    }

    navigate("/CheckoutPage");
  };

  const handleContinueShopping = () => {
    navigate("/ProductCategory");
  };

  return (
    <section className="cart-container">
      <h2 className="cart-title">Shopping Cart</h2>

        {cart.length === 0 ? (
          <div className="empty-cart-section">
            <img src={emptycart} alt="Empty Cart" className="empty-cart-img" />
            <h3>Your Cart Is Currently Empty!</h3>
            <p>
              Before proceeding to checkout, you must add some products to your shopping cart.  
              You’ll find a lot of interesting items on our <strong>Shop</strong> page.
            </p>
            <button className="return-btn" onClick={handleContinueShopping}>
              Return To Shop
            </button>
          </div>
        ) : (

        <>
        
      <div className="cart-table-wrapper">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Items</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td className="cart-item-info">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <h5>{item.name}</h5>
                      <p>₱{parseFloat(item.price).toFixed(2)}</p>
                    </div>
                  </td>
                  <td>
                    <div className="qty-controls">
                      <button onClick={() => handleDecrease(item.id)}>-</button>
                      <span>{item.quantity || 1}</span>
                      <button onClick={() => handleIncrease(item.id)}>+</button>
                    </div>
                  </td>
                  <td>₱{(parseFloat(item.price) * (item.quantity || 1)).toFixed(2)}</td>
                  <td>
                    <button
                      className="remove-icon"
                      onClick={() => handleRemove(item.id)}
                    >
                      <i className='bxr  bx-trash'  ></i> 
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
      </div>
          <div className="cart-footer">
            <button
              className="continue-btn"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
            <div className="total-section">
              <h4>Total: ₱{total.toFixed(2)}</h4>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default CartPage;
