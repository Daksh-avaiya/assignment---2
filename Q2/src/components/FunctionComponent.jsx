import React from 'react';

const FunctionComponent = () => {
  return (
    <div className="premium-card">
      <h2 className="mb-4">1. Function Component</h2>
      <div className="p-4 rounded" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <h4 className="text-primary">Hello, React Developer!</h4>
        <p className="mb-0 text-muted">
          This is a simple function component rendered dynamically in our Vite application.
          It uses modern ES6 syntax and React best practices.
        </p>
      </div>
    </div>
  );
};

export default FunctionComponent;
