import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="premium-card text-center">
      <h2 className="mb-4">3. Counter Application</h2>
      
      <div className="display-1 fw-bold mb-4" style={{ color: 'var(--primary-color)' }}>
        {count}
      </div>
      
      <div className="d-flex justify-content-center gap-3">
        <button className="btn-outline" onClick={() => setCount(prev => prev - 1)}>
          Decrement
        </button>
        <button className="btn-outline" onClick={() => setCount(0)}>
          Reset
        </button>
        <button className="btn-premium" onClick={() => setCount(prev => prev + 1)}>
          Increment
        </button>
      </div>
    </div>
  );
};

export default Counter;
