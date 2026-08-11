import React, { useState } from 'react';

const ManualValidation = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = (name, value) => {
    let errorMsg = '';
    if (name === 'username' && value.length < 3) errorMsg = 'Username must be at least 3 characters.';
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errorMsg = 'Invalid email address.';
    if (name === 'password' && value.length < 6) errorMsg = 'Password must be at least 6 characters.';
    return errorMsg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: validate(name, value) });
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
    <div>
      <h2>6. Manual Live Validation</h2>
      <form onSubmit={handleSubmit} className="mt-4">
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input type="text" name="username" value={formData.username} onChange={handleChange} className="form-control" />
          {errors.username && <div className="text-danger mt-1">{errors.username}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-control" />
          {errors.email && <div className="text-danger mt-1">{errors.email}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} className="form-control" />
          {errors.password && <div className="text-danger mt-1">{errors.password}</div>}
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
};

export default ManualValidation;
