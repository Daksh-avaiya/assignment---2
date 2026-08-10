import React, { useState, useRef } from 'react';

const UseStateRef = () => {
  const [text, setText] = useState('');
  const [renderCount, setRenderCount] = useState(0);
  const inputRef = useRef(null);
  const renderRef = useRef(0);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  const handleTextChange = (e) => {
    setText(e.target.value);
    renderRef.current = renderRef.current + 1;
    // We update state just to trigger a re-render for demonstration
    setRenderCount(renderRef.current);
  };

  return (
    <div className="premium-card">
      <h2 className="mb-4">4. useState & useRef</h2>
      
      <div className="mb-4">
        <input 
          ref={inputRef}
          type="text" 
          value={text}
          onChange={handleTextChange}
          className="form-control-custom"
          placeholder="Type something..."
        />
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="mb-1 text-muted">Current Value:</p>
          <h5>{text || 'Empty'}</h5>
        </div>
        <div className="text-end">
          <p className="mb-1 text-muted">Render Count (useRef):</p>
          <h5>{renderCount}</h5>
        </div>
      </div>

      <button className="btn-premium w-100" onClick={handleFocus}>
        Focus Input using useRef
      </button>
    </div>
  );
};

export default UseStateRef;
