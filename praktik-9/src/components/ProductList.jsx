import React from 'react';
import { useTheme } from '../context/ThemeContext';
import ProductCard from './ProductCard';

const ProductList = () => {
  const { theme } = useTheme();

  const products = [
    { id: 1, name: 'Laptop', price: 12000000, description: 'HP Victus 16' },
    { id: 2, name: 'Smartphone', price: 5000000, description: 'iPhone 17' },
    { id: 3, name: 'Headphones', price: 800000, description: 'HyperX' },
    { id: 4, name: 'Keyboard', price: 600000, description: 'Rexus Cerberus' },
    { id: 5, name: 'Mouse', price: 300000, description: 'Logitech G Pro Superlight' },
    { id: 6, name: 'Monitor', price: 2500000, description: 'Asus TUF' },
  ];

  return (
    <div className={`product-list ${theme}`}>
      <h2>Our Products</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;