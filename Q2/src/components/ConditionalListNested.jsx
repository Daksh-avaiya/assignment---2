import React, { useState } from 'react';

const CardWrapper = ({ children, title }) => (
  <div className="card mt-3">
    <div className="card-header">{title}</div>
    <div className="card-body">{children}</div>
  </div>
);

const ProductItem = ({ product }) => (
  <div className="d-flex justify-content-between align-items-center p-2 mb-2 border rounded">
    <span>{product.name}</span>
    {product.inStock ? (
      <span className="badge bg-success">In Stock</span>
    ) : (
      <span className="badge bg-danger">Out of Stock</span>
    )}
  </div>
);

const ConditionalListNested = () => {
  const [showList, setShowList] = useState(true);

  const products = [
    { id: 1, name: 'Premium Laptop', inStock: true },
    { id: 2, name: 'Wireless Headphones', inStock: false },
    { id: 3, name: 'Mechanical Keyboard', inStock: true },
  ];

  return (
    <div>
      <h2>2. Conditional, List, Nested & Children</h2>
      <button className="btn btn-primary my-3" onClick={() => setShowList(!showList)}>
        Toggle Product List
      </button>

      {showList && (
        <CardWrapper title="Available Products">
          {products.map(product => (
            <ProductItem key={product.id} product={product} />
          ))}
        </CardWrapper>
      )}
    </div>
  );
};

export default ConditionalListNested;
