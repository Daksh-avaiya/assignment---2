import React, { useState } from 'react';

// 4. Children (Containment)
const CardWrapper = ({ children, title }) => (
  <div className="p-3 mb-3 rounded border border-secondary" style={{ background: 'rgba(0,0,0,0.1)' }}>
    <h5 className="border-bottom border-secondary pb-2 mb-3">{title}</h5>
    {children}
  </div>
);

// 3. Nested Component
const ProductItem = ({ product }) => (
  <div className="d-flex justify-content-between align-items-center p-2 mb-2 rounded bg-dark">
    <span>{product.name}</span>
    {/* 1. Conditional Rendering */}
    {product.inStock ? (
      <span className="badge bg-success">In Stock</span>
    ) : (
      <span className="badge bg-danger">Out of Stock</span>
    )}
  </div>
);

const ConditionalListNested = () => {
  const [showList, setShowList] = useState(true);

  // 2. List Data
  const products = [
    { id: 1, name: 'Premium Laptop', inStock: true },
    { id: 2, name: 'Wireless Headphones', inStock: false },
    { id: 3, name: 'Mechanical Keyboard', inStock: true },
  ];

  return (
    <div className="premium-card">
      <h2 className="mb-4">2. Conditional, List, Nested & Children</h2>
      
      <button 
        className="btn-premium mb-4" 
        onClick={() => setShowList(!showList)}
      >
        Toggle Product List
      </button>

      {/* Conditional Rendering at parent level */}
      {showList && (
        <CardWrapper title="Available Products">
          {/* List Rendering & Nested Components */}
          {products.map(product => (
            <ProductItem key={product.id} product={product} />
          ))}
        </CardWrapper>
      )}
    </div>
  );
};

export default ConditionalListNested;
