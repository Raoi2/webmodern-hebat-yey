import React, { useState } from 'react';
import './App.css';

import Header from './components/Header/Header';
import UserCard from './components/UserCard/UserCard';
import ProductList from './components/ProductList/ProductList';
import Button from './components/Button/Button';

function App() {
  const [currentUser] = useState({ name: 'Admin', avatar: '/admin.png' });

  const [users, setUsers] = useState([
    { id: 1, name: 'Muhammad Raffi Akbar Tjg', email: 'mraffiakbar2005@gmail.com', avatar: '/admin.jpeg', role: 'User', isActive: true },
    { id: 2, name: 'Ryn', email: 'ryn@gmail.com', avatar: '/user.jpeg', role: 'Moderator', isActive: true },
    { id: 3, name: 'Big Moo', email: 'niceguymo@gmail.com', avatar: '/raoi.jpg', role: 'Admin', isActive: false }
  ]);

  const [products, setProducts] = useState([
    { id: 1, name: 'Laptop Victus 15', price: 8500000, category: 'Electronics', image: '/laptop.jpeg', stock: 3 },
    { id: 2, name: 'Smartphone Samsung A52', price: 4200000, category: 'Electronics', image: '/phone.jpeg', stock: 0 },
    { id: 3, name: 'Buku Death Note', price: 150000, category: 'Books', image: '/book.jpeg', stock: 8 },
    { id: 4, name: 'Mouse Wireless Rexus', price: 350000, category: 'Electronics', image: '/mouse.jpeg', stock: 5 }
  ]);

  const handleEditUser = (userId) => alert(`Edit user dengan ID: ${userId}`);
  const handleDeleteUser = (userId) => setUsers(users.filter(u => u.id !== userId));

  const handleAddNewUser = () => {
    const newUser = {
      id: users.length + 1,
      name: `User Baru ${users.length + 1}`,
      email: `user${users.length + 1}@example.com`,
      avatar: '/user.png',
      role: ['User', 'Moderator', 'Admin'][Math.floor(Math.random() * 3)],
      isActive: Math.random() > 0.3
    };
    setUsers([...users, newUser]);
  };

  const handleAddToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    alert(`Menambahkan ${product.name} ke keranjang`);
  };

  return (
    <div className="App">
      <Header
        title="Demo Komponen React dengan Props"
        subtitle="Pemrograman Web Modern - Pertemuan 3"
        user={currentUser}
      />

      <main className="App-main">
        {/* Bagian User */}
        <section className="section">
          <div className="section-header">
            <h2>Manajemen Pengguna ({users.length} users)</h2>
            <Button variant="primary" onClick={handleAddNewUser}>
              + Tambah User
            </Button>
          </div>

          <div className="users-grid">
            {users.map(user => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEditUser}
                onDelete={handleDeleteUser}
              />
            ))}
          </div>
        </section>

        {/* Bagian Produk */}
        <section className="section">
          <div className="section-header">
            <h2>Katalog Produk</h2>
            <Button
              variant="primary"
              onClick={() => {
                const newProduct = {
                  id: products.length + 1,
                  name: `Produk Baru #${products.length + 1}`,
                  price: Math.floor(Math.random() * 1000000) + 100000,
                  category: 'Others',
                  image: '/others.png',
                  stock: Math.floor(Math.random() * 10)
                };
                setProducts([...products, newProduct]);
              }}
            >
              + Tambah Produk
            </Button>
          </div>

          <ProductList products={products} onAddToCart={handleAddToCart} />
        </section>
      </main>
    </div>
  );
}

export default App;
