import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="text-center">
      <h2>3. Counter Application</h2>
      <h1 className="display-4 my-4">{count}</h1>
      <div className="d-flex justify-content-center gap-2">
        <button className="btn btn-danger" onClick={() => setCount(count - 1)}>Decrement</button>
        <button className="btn btn-secondary" onClick={() => setCount(0)}>Reset</button>
        <button className="btn btn-success" onClick={() => setCount(count + 1)}>Increment</button>
      </div>
    </div>
  );
};

export default Counter;
