// src/components/SocialShare.jsx
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const SocialShare = ({ product }) => {
  const { theme } = useTheme();
  
  const shareUrl = window.location.href;
  const shareText = `Check out ${product.name} on MyShop!`;

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`
  };

  const handleShare = (platform) => {
    window.open(shareLinks[platform], '_blank', 'width=600,height=400');
  };

  return (
    <div className={`social-share ${theme}`}>
      <span>Share: </span>
      <button onClick={() => handleShare('facebook')} className="share-btn facebook">
        📘
      </button>
      <button onClick={() => handleShare('twitter')} className="share-btn twitter">
        🐦
      </button>
      <button onClick={() => handleShare('whatsapp')} className="share-btn whatsapp">
        💬
      </button>
      <button onClick={() => handleShare('telegram')} className="share-btn telegram">
        📱
      </button>
    </div>
  );
};