import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Default avatar jika user belum upload foto
  const defaultAvatar = '👤';

  const login = async (email, password) => {
    setIsLoading(true);
    setTimeout(() => {
      setUser({
        id: 1,
        name: 'Muhammad Raffi',
        email: email,
        avatar: defaultAvatar,
        profilePicture: null // Tambah field untuk foto
      });
      setIsLoading(false);
    }, 1000);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updatedData) => {
    setUser(prev => ({ ...prev, ...updatedData }));
  };

  // Function untuk upload foto profil
  const uploadProfilePicture = (file) => {
    return new Promise((resolve, reject) => {
      if (!file) {
        reject(new Error('No file provided'));
        return;
      }

      // Validasi tipe file
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!validTypes.includes(file.type)) {
        reject(new Error('Hanya file JPEG, PNG, atau GIF yang diizinkan'));
        return;
      }

      // Validasi ukuran file (max 2MB)
      const maxSize = 2 * 1024 * 1024; // 2MB
      if (file.size > maxSize) {
        reject(new Error('Ukuran file maksimal 2MB'));
        return;
      }

      // Simulasi upload (dalam real app, ini akan ke backend)
      setIsLoading(true);
      setTimeout(() => {
        const reader = new FileReader();
        reader.onload = (e) => {
          setUser(prev => ({
            ...prev,
            profilePicture: e.target.result, // Simpan sebagai base64
            avatar: null // Nonaktifkan avatar emoji jika ada foto
          }));
          setIsLoading(false);
          resolve(e.target.result);
        };
        reader.onerror = () => {
          setIsLoading(false);
          reject(new Error('Gagal membaca file'));
        };
        reader.readAsDataURL(file);
      }, 1500);
    });
  };

  // Function untuk menghapus foto profil
  const removeProfilePicture = () => {
    setUser(prev => ({
      ...prev,
      profilePicture: null,
      avatar: defaultAvatar
    }));
  };

  const value = {
    user,
    isLoading,
    login,
    logout,
    updateProfile,
    uploadProfilePicture,
    removeProfilePicture,
    isAuthenticated: !!user
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;