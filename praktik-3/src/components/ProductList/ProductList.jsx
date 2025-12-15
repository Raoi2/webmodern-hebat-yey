import React from 'react';
import './ProductList.css';

const ProductItem = ({ product, onAddToCart }) => {
  const { id, name, price, category, image, stock } = product;

  return (
    <div className="product-item">
      <div className="product-image">
        <img src={image} alt={name} />
        {stock === 0 && <div className="out-of-stock">Stok Habis</div>}
      </div>

      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{price.toLocaleString('id-ID')}</p>

        <button
          className="add-to-cart-btn"
          disabled={stock === 0}
          onClick={() => onAddToCart(id)}
        >
          {stock === 0 ? 'Stok Habis' : 'Tambah ke Keranjang'}
        </button>
      </div>
    </div>
  );
};

const ProductList = ({ products, onAddToCart }) => {
  if (!products || products.length === 0) {
    return <div className="product-list"><h2>Belum ada produk tersedia</h2></div>;
  }

  return (
    <div className="product-list">
      <h2>Daftar Produk ({products.length} items)</h2>
      <div className="products-grid">
        {products.map((p) => (
          <ProductItem key={p.id} product={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
