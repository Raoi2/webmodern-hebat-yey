// src/components/HeroSection.jsx
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const HeroSection = () => {
  const { theme } = useTheme();

  return (
    <section className="hero-section glass-card">
      <div className="hero-content">
        <h1 className="hero-title animate-pulse">
          Discover Amazing Products
        </h1>
        <p className="hero-subtitle">
          Explore our curated collection of premium products with exclusive deals and fast shipping. 
          Your satisfaction is our priority.
        </p>
        <div className="hero-actions">
          <button className="btn btn-lg btn-primary">
            🚀 Shop Now
          </button>
          <button className="btn btn-lg btn-outline">
            📚 Learn More
          </button>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card glass-card">
          <div className="feature-icon">🚚</div>
          <h3 className="feature-title">Free Shipping</h3>
          <p className="feature-description">Free delivery for orders above Rp 500.000</p>
        </div>
        
        <div className="feature-card glass-card">
          <div className="feature-icon">🔒</div>
          <h3 className="feature-title">Secure Payment</h3>
          <p className="feature-description">100% secure payment processing</p>
        </div>
        
        <div className="feature-card glass-card">
          <div className="feature-icon">↩️</div>
          <h3 className="feature-title">Easy Returns</h3>
          <p className="feature-description">30-day money back guarantee</p>
        </div>
        
        <div className="feature-card glass-card">
          <div className="feature-icon">📞</div>
          <h3 className="feature-title">24/7 Support</h3>
          <p className="feature-description">Round the clock customer service</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;