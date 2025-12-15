// src/components/ProductRecommendations.jsx
import React from 'react';
import { useTheme } from '../context/ThemeContext';
import ProductCard from './ProductCard';

const ProductRecommendations = ({ currentProduct }) => {
  const { theme } = useTheme();
  
  // Simulasi recommended products berdasarkan kategori
  const recommendedProducts = [
    { id: 7, name: 'Wireless Earbuds', price: 450000, description: 'True wireless earbuds', category: 'electronics' },
    { id: 8, name: 'Phone Case', price: 150000, description: 'Protective phone case', category: 'accessories' },
    { id: 9, name: 'Tablet', price: 3500000, description: '10-inch tablet', category: 'electronics' },
  ];

  return (
    <div className={`product-recommendations ${theme}`}>
      <h3>You Might Also Like</h3>
      <div className="recommendations-grid">
        {recommendedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};