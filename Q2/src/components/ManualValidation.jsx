import React, { useState } from 'react';

const ManualValidation = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = (name, value) => {
    let errorMsg = '';
    if (name === 'username') {
      if (value.length < 3) errorMsg = 'Username must be at least 3 characters.';
    } else if (name === 'email') {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(value)) errorMsg = 'Invalid email address.';
    } else if (name === 'password') {
      if (value.length < 6) errorMsg = 'Password must be at least 6 characters.';
    }
    return errorMsg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Live validation
    const errorMsg = validate(name, value);
    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const errorMsg = validate(key, formData[key]);
      if (errorMsg) newErrors[key] = errorMsg;
    });
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      alert('Form submitted successfully!');
      setFormData({ username: '', email: '', password: '' });
    }
  };

  return (
    <div className="premium-card">
      <h2 className="mb-4">6. Manual Live Validation</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label text-muted">Username</label>
          <input 
            type="text" 
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={`form-control-custom ${errors.username ? 'border-danger' : ''}`}
            placeholder="Enter username"
          />
          {errors.username && <span className="error-text">{errors.username}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label text-muted">Email</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`form-control-custom ${errors.email ? 'border-danger' : ''}`}
            placeholder="Enter email"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="mb-4">
          <label className="form-label text-muted">Password</label>
          <input 
            type="password" 
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`form-control-custom ${errors.password ? 'border-danger' : ''}`}
            placeholder="Enter password"
          />
          {errors.password && <span className="error-text">{errors.password}</span>}
        </div>

        <button type="submit" className="btn-premium w-100">Submit Form</button>
      </form>
    </div>
  );
};

export default ManualValidation;
