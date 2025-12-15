import React from 'react';
import Button from '../Button/Button';
import './UserCard.css';

const UserCard = ({ user, onEdit, onDelete }) => {
  const { id, name, email, role = 'USER', avatar, isActive = true } = user;

  return (
    <div className={`user-card ${isActive ? '' : 'inactive'}`}>
      <div className="user-avatar">
        <img src={avatar || '/user.png'} alt={name} />
        {isActive && <span className="status-indicator" />}
      </div>

      <div className="user-info">
        <h3 className="user-name">{name}</h3>
        <p className="user-email">{email}</p>
        <span className="user-role">{role}</span>
      </div>

      <div className="user-actions">
        <Button variant="secondary" size="small" onClick={() => onEdit(id)}>Edit</Button>
        <Button variant="secondary" size="small" onClick={() => onDelete(id)}>Delete</Button>
      </div>
    </div>
  );
};

export default UserCard;
