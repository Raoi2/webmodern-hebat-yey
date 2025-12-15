// src/components/ProductReviews.jsx
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const ProductReviews = ({ productId }) => {
  const { theme } = useTheme();
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const review = {
      id: Date.now(),
      productId,
      rating: newReview.rating,
      comment: newReview.comment,
      user: 'Current User',
      date: new Date().toLocaleDateString()
    };
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '' });
  };

  return (
    <div className={`product-reviews ${theme}`}>
      <h3>Customer Reviews</h3>
      
      <form onSubmit={handleSubmitReview} className="review-form">
        <div className="rating-input">
          <label>Rating:</label>
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              type="button"
              className={`star ${star <= newReview.rating ? 'active' : ''}`}
              onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
            >
              ⭐
            </button>
          ))}
        </div>
        
        <textarea
          placeholder="Write your review..."
          value={newReview.comment}
          onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
          required
        />
        
        <button type="submit" className="btn btn-primary">
          Submit Review
        </button>
      </form>

      <div className="reviews-list">
        {reviews.map(review => (
          <div key={review.id} className="review-item">
            <div className="review-header">
              <strong>{review.user}</strong>
              <span className="rating">{"⭐".repeat(review.rating)}</span>
              <span className="date">{review.date}</span>
            </div>
            <p>{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};