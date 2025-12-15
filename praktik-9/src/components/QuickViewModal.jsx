// src/components/QuickViewModal.jsx
import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { theme } = useTheme();
  const { addToCart } = useCart();
  const { isAuthenticated } = useUser();

  if (!isOpen) return null;

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    addToCart(product);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content ${theme}`} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-body">
          <div className="product-image">
            <img src={`https://picsum.photos/400/300?random=${product.id}`} alt={product.name} />
          </div>
          
          <div className="product-details">
            <h2>{product.name}</h2>
            <p className="price">Rp {product.price.toLocaleString('id-ID')}</p>
            <p className="description">{product.description}</p>
            
            <div className="product-features">
              <h4>Features:</h4>
              <ul>
                <li>High quality materials</li>
                <li>1 year warranty</li>
                <li>Free returns within 30 days</li>
              </ul>
            </div>
            
            <button
              onClick={handleAddToCart}
              className="btn btn-primary btn-large"
              disabled={!isAuthenticated}
            >
              {isAuthenticated ? 'Add to Cart' : 'Login to Buy'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};