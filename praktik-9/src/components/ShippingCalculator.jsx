// src/components/ShippingCalculator.jsx
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

const ShippingCalculator = () => {
  const { theme } = useTheme();
  const { getTotalPrice } = useCart();
  const [destination, setDestination] = useState('');
  const [shippingOption, setShippingOption] = useState('standard');
  
  const shippingOptions = [
    { id: 'standard', name: 'Standard Delivery', price: 15000, days: '3-5' },
    { id: 'express', name: 'Express Delivery', price: 30000, days: '1-2' },
    { id: 'same-day', name: 'Same Day Delivery', price: 50000, days: 'Today' },
  ];

  const selectedShipping = shippingOptions.find(opt => opt.id === shippingOption);

  return (
    <div className={`shipping-calculator ${theme}`}>
      <h4>Shipping Information</h4>
      
      <div className="form-group">
        <label>Destination City:</label>
        <input
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Enter your city"
        />
      </div>

      <div className="shipping-options">
        <label>Shipping Method:</label>
        {shippingOptions.map(option => (
          <div key={option.id} className="shipping-option">
            <input
              type="radio"
              id={option.id}
              name="shipping"
              checked={shippingOption === option.id}
              onChange={() => setShippingOption(option.id)}
            />
            <label htmlFor={option.id}>
              <span className="option-name">{option.name}</span>
              <span className="option-details">
                {option.days} days • Rp {option.price.toLocaleString('id-ID')}
              </span>
            </label>
          </div>
        ))}
      </div>

      {selectedShipping && (
        <div className="shipping-summary">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>Rp {getTotalPrice().toLocaleString('id-ID')}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Rp {selectedShipping.price.toLocaleString('id-ID')}</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>Rp {(getTotalPrice() + selectedShipping.price).toLocaleString('id-ID')}</span>
          </div>
        </div>
      )}
    </div>
  );
};