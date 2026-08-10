import React, { useState } from 'react';

const App = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Master React Fundamentals', completed: true },
    { id: 2, text: 'Build a premium UI', completed: false },
    { id: 3, text: 'Organize folders correctly', completed: true },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    setTodos([
      ...todos,
      { id: Date.now(), text: inputValue, completed: false }
    ]);
    setInputValue('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="premium-card">
      <h2 className="mb-4 text-center">To-Do Application (Q3)</h2>
      
      <form onSubmit={handleAdd} className="d-flex gap-2 mb-4">
        <input 
          type="text"
          className="form-control-custom m-0"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="btn-premium px-4">Add</button>
      </form>

      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="text-center text-muted mt-3">No tasks yet. Enjoy your day!</p>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="d-flex align-items-center gap-3">
                <input 
                  type="checkbox"
                  className="form-check-input m-0"
                  style={{ width: '1.2rem', height: '1.2rem', cursor: 'pointer' }}
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span style={{ fontSize: '1.1rem' }}>{todo.text}</span>
              </div>
              <button 
                className="btn btn-sm btn-outline-danger border-0" 
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default App;
