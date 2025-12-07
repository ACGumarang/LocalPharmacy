
// Retrieve the current cart from localStorage
export const getCart = () => {
  return JSON.parse(localStorage.getItem("cart")) || [];
};

// Save the cart back to localStorage
export const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// Add a product to the cart
export const addToCart = (product) => {
  const cart = getCart();
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  alert(`${product.name} has been added to your cart!`);
};

// Update product quantity
export const updateCartQuantity = (productId, newQuantity) => {
  const cart = getCart();
  const item = cart.find((p) => p.id === productId);
  if (item) {
    item.quantity = newQuantity;
    saveCart(cart);
  }
};

// Remove a specific item
export const removeFromCart = (productId) => {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
};

// Clear the entire cart
export const clearCart = () => {
  localStorage.removeItem("cart");
};

