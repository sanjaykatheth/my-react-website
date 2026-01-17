import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Find the perfect template for your site</h1>
        <p>Choose from over 800 professional templates to build your website.</p>
        <div className="search-container">
          <input type="text" placeholder="Search templates..." className="search-input" />
          <button className="search-button">Search</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;