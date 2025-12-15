// src/components/SearchBar.jsx
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const SearchBar = ({ onSearch, onFilter }) => {
  const { theme } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const categories = ['all', 'electronics', 'computers', 'accessories', 'gadgets'];

  return (
    <div className={`search-bar ${theme}`}>
      <div className="search-input">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            onSearch(e.target.value);
          }}
        />
        <span className="search-icon">🔍</span>
      </div>
      
      <select 
        value={category} 
        onChange={(e) => {
          setCategory(e.target.value);
          onFilter('category', e.target.value);
        }}
      >
        {categories.map(cat => (
          <option key={cat} value={cat}>
            {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </option>
        ))}
      </select>

      <select 
        value={priceRange}
        onChange={(e) => {
          setPriceRange(e.target.value);
          onFilter('price', e.target.value);
        }}
      >
        <option value="all">All Prices</option>
        <option value="0-500000">Under Rp 500.000</option>
        <option value="500000-2000000">Rp 500.000 - 2.000.000</option>
        <option value="2000000-10000000">Rp 2.000.000 - 10.000.000</option>
        <option value="10000000+">Above Rp 10.000.000</option>
      </select>
    </div>
  );
};