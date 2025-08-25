import React, { useState } from 'react';
import Menu from './components/Menu';
import Cart from './components/Cart';

function App() {
  // State for cart
  const [cart, setCart] = useState([]);

  // Function to add item to cart
  const addToCart = (food) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === food.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...food, quantity: 1 }];
      }
    });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>🍔 Online Food Ordering System</h1>
      <Menu addToCart={addToCart} />
      <Cart cart={cart} />
    </div>
  );
}

export default App;
