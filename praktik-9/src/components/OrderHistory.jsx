// src/components/OrderHistory.jsx
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const OrderHistory = () => {
  const { theme } = useTheme();

  const orders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      items: ['Laptop', 'Mouse'],
      total: 12300000,
      status: 'delivered',
      tracking: 'TRK123456789'
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      items: ['Headphones'],
      total: 800000,
      status: 'shipped',
      tracking: 'TRK987654321'
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      delivered: 'success',
      shipped: 'warning',
      processing: 'info',
      cancelled: 'danger'
    };
    return colors[status] || 'info';
  };

  return (
    <div className={`order-history ${theme}`}>
      <h2>Order History</h2>
      <div className="orders-list">
        {orders.map(order => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <strong>Order {order.id}</strong>
                <span className="order-date">{order.date}</span>
              </div>
              <span className={`status ${getStatusColor(order.status)}`}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>
            
            <div className="order-details">
              <p>{order.items.join(', ')}</p>
              <p className="order-total">Total: Rp {order.total.toLocaleString('id-ID')}</p>
            </div>
            
            {order.tracking && (
              <div className="tracking-info">
                <span>Tracking: {order.tracking}</span>
                <button className="btn btn-sm btn-outline">Track Order</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};