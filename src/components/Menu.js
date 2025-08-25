import React from 'react';
import FoodCard from './FoodCard';

const Menu = ({ addToCart }) => {
  const foodItems = [
    { id: 1, name: 'Pizza', price: 250, description: 'Cheesy delight' },
    { id: 2, name: 'Burger', price: 120, description: 'Crispy & juicy' },
    { id: 3, name: 'Pasta', price: 180, description: 'Creamy Italian pasta' },
    { id: 4, name: 'Biryani', price: 300, description: 'Spicy & aromatic' },
  ];

  return (
    <div>
      <h2>📋 Menu</h2>
      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        {foodItems.map((food) => (
          <FoodCard key={food.id} food={food} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

export default Menu;
