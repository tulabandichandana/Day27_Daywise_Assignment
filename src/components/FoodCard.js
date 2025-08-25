import React from 'react';

const FoodCard = ({ food, addToCart }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '10px',
      padding: '15px',
      width: '180px',
      textAlign: 'center',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
    }}>
      <h3>{food.name}</h3>
      <p>{food.description}</p>
      <p>💲{food.price}</p>
      <button
        onClick={() => addToCart(food)}
        style={{
          background: 'green',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default FoodCard;
