import React from 'react';
import './Categories.css';

const Categories = () => {
  const categories = [
    'All Templates',
    'Business',
    'Online Store',
    'Portfolio',
    'Blog',
    'Photography',
    'Restaurant',
    'Events',
    'Music',
    'Art & Design'
  ];

  return (
    <section className="categories">
      <div className="categories-container">
        {categories.map((category, index) => (
          <button key={index} className="category-button">
            {category}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Categories;