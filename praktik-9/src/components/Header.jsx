import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';
import { useCart } from '../context/CartContext';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const { theme } = useTheme();
  const { user, isAuthenticated, logout } = useUser();
  const { getTotalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${theme} ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">🛍️</div>
          <h1>MyShop</h1>
        </div>

        <nav className="nav">
          <ThemeToggle />
          
          <div className="cart-info">
            <span>🛒</span>
            <span>{getTotalItems()} Items</span>
          </div>

          <div className="user-info">
            {isAuthenticated ? (
              <div className="user-menu">
                <div className="user-avatar">
                  {user?.profilePicture ? (
                    <img src={user.profilePicture} alt={user.name} />
                  ) : (
                    <span>{user?.avatar || '👤'}</span>
                  )}
                </div>
                <span>Hello, {user.name}</span>
                <button onClick={logout} className="btn btn-sm btn-outline">
                  Logout
                </button>
              </div>
            ) : (
              <div className="welcome-text">
                <span>Welcome! </span>
                <button className="btn btn-sm btn-primary">
                  Login
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;