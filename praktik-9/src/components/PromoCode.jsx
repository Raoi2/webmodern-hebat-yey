// src/components/PromoCode.jsx
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

const PromoCode = () => {
  const { theme } = useTheme();
  const { applyDiscount } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);

  const validPromoCodes = {
    'WELCOME10': { discount: 10, type: 'percentage' },
    'SAVE5000': { discount: 5000, type: 'fixed' },
    'FREESHIP': { discount: 15000, type: 'shipping' },
  };

  const handleApplyPromo = () => {
    const promo = validPromoCodes[promoCode.toUpperCase()];
    if (promo) {
      applyDiscount(promo);
      setAppliedPromo(promo);
      setPromoCode('');
    } else {
      alert('Invalid promo code!');
    }
  };

  return (
    <div className={`promo-code ${theme}`}>
      <h4>Promo Code</h4>
      {appliedPromo ? (
        <div className="applied-promo">
          <span>✅ Promo applied! </span>
          <button 
            onClick={() => {
              applyDiscount(null);
              setAppliedPromo(null);
            }}
            className="btn btn-sm btn-outline"
          >
            Remove
          </button>
        </div>
      ) : (
        <div className="promo-input">
          <input
            type="text"
            placeholder="Enter promo code"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
          />
          <button onClick={handleApplyPromo} className="btn btn-primary">
            Apply
          </button>
        </div>
      )}
    </div>
  );
};