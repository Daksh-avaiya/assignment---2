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
    setRenderCount(renderRef.current);
  };

  return (
    <div>
      <h2>4. useState & useRef</h2>
      <div className="my-3">
        <input 
          ref={inputRef}
          type="text" 
          value={text}
          onChange={handleTextChange}
          className="form-control"
          placeholder="Type something..."
        />
      </div>
      <p>Current Value: <strong>{text || 'Empty'}</strong></p>
      <p>Render Count (tracked with useRef): <strong>{renderCount}</strong></p>
      <button className="btn btn-primary" onClick={handleFocus}>Focus Input using useRef</button>
    </div>
  );
};

export default UseStateRef;
