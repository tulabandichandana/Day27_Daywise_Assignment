import React from 'react';

const Cart = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ marginTop: '30px' }}>
      <h2>🛒 Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <div>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} (x{item.quantity}) — 💲{item.price * item.quantity}
              </li>
            ))}
          </ul>
          <h3>Total: 💲{total}</h3>
          <button
            style={{
              background: 'blue',
              color: 'white',
              border: 'none',
              padding: '10px 15px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
            onClick={() => alert('Order placed successfully! 🎉')}
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
