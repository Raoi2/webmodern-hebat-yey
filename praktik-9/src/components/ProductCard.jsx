import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

const ProductCard = ({ product }) => {
  const { theme } = useTheme();
  const { addToCart } = useCart();
  const { isAuthenticated } = useUser();
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    addToCart(product);
  };

  return (
    <div 
      className={`glass-card product-card ${theme} animate-fadeInUp`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        animationDelay: `${product.id * 0.1}s`
      }}
    >
      <div className="product-image">
        <img 
          src={`https://picsum.photos/400/300?random=${product.id}&blur=${isHovered ? 2 : 0}`} 
          alt={product.name}
        />
        <div className="product-badge">
          🔥 Popular
        </div>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price">
          Rp {product.price.toLocaleString('id-ID')}
        </div>
        
        <div className="product-rating">
          <div className="stars">
            {'⭐'.repeat(5)}
            <span className="rating-text">(4.8)</span>
          </div>
        </div>
      </div>

      <div className="product-actions">
        <button
          onClick={handleAddToCart}
          className={`btn btn-primary ${!isAuthenticated ? 'btn-outline' : ''}`}
          disabled={!isAuthenticated}
        >
          {isAuthenticated ? (
            <>
              🛒 Add to Cart
            </>
          ) : (
            '🔒 Login to Buy'
          )}
        </button>
        <button className="btn btn-outline">
          ❤️
        </button>
      </div>
    </div>
  );
};

export default ProductCard;