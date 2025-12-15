import React, { useState, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useUser } from '../context/UserContext';

const UserProfile = () => {
  const { theme } = useTheme();
  const { user, isAuthenticated, login, logout, updateProfile, uploadProfilePicture, removeProfilePicture, isLoading } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef(null);

  const handleLogin = (e) => {
    e.preventDefault();
    setUploadError('');
    login(email, password);
    setEmail('');
    setPassword('');
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setUploadError('');
    updateProfile({ name });
    setEditMode(false);
  };

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadError('');

    try {
      await uploadProfilePicture(file);
      setUploadError('');
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
      // Reset input file
      e.target.value = '';
    }
  };

  const handleRemovePicture = () => {
    setUploadError('');
    removeProfilePicture();
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Komponen untuk menampilkan foto profil
  const ProfilePicture = () => {
    if (user?.profilePicture) {
      return (
        <div className="profile-picture-container">
          <img 
            src={user.profilePicture} 
            alt="Profile" 
            className="profile-picture"
          />
          <div className="profile-picture-actions">
            <button 
              type="button"
              onClick={triggerFileInput}
              className="btn btn-sm btn-outline"
              disabled={uploading}
            >
              {uploading ? 'Uploading...' : 'Ganti Foto'}
            </button>
            <button 
              type="button"
              onClick={handleRemovePicture}
              className="btn btn-sm btn-danger"
              disabled={uploading}
            >
              Hapus
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="profile-picture-container">
        <div className="avatar-placeholder">
          {user?.avatar || '👤'}
        </div>
        <button 
          type="button"
          onClick={triggerFileInput}
          className="btn btn-sm btn-primary"
          disabled={uploading}
        >
          {uploading ? 'Uploading...' : 'Upload Foto'}
        </button>
      </div>
    );
  };

  if (!isAuthenticated) {
    return (
      <div className={`user-profile ${theme}`}>
        <h2>Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Email:</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Password:</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn btn-primary">
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="demo-credentials">
          <p><strong>Demo:</strong> Use any email and password</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`user-profile ${theme}`}>
      <h2>User Profile</h2>
      
      {/* Input file hidden */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/jpeg,image/jpg,image/png,image/gif"
        style={{ display: 'none' }}
      />

      {/* Error message */}
      {uploadError && (
        <div className="error-message">
          {uploadError}
        </div>
      )}

      {!editMode ? (
        <div className="profile-info">
          {/* Foto Profil */}
          <ProfilePicture />

          <div className="details">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
          
          <div className="profile-actions">
            <button onClick={() => setEditMode(true)} className="btn btn-outline">
              Edit Profile
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleUpdateProfile} className="edit-form">
          {/* Foto Profil di Edit Mode */}
          <div className="form-group">
            <label>Foto Profil:</label>
            <ProfilePicture />
            <p className="file-info">
              Format: JPEG, PNG, GIF (max 2MB)
            </p>
          </div>

          <div className="form-group">
            <label>Name:</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Save
            </button>
            <button 
              type="button" 
              onClick={() => setEditMode(false)}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default UserProfile;