import React from 'react';
import { useForm } from 'react-hook-form';

const ThirdPartyValidation = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    mode: 'onChange' // Live validation
  });

  const onSubmit = (data) => {
    alert(`Form submitted successfully with: ${JSON.stringify(data)}`);
    reset();
  };

  return (
    <div className="premium-card">
      <h2 className="mb-4">7. 3rd Party Validation (React Hook Form)</h2>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label text-muted">Full Name</label>
          <input 
            {...register('fullName', { required: 'Full Name is required', minLength: { value: 4, message: 'Minimum length is 4' } })}
            className={`form-control-custom ${errors.fullName ? 'border-danger' : ''}`}
            placeholder="John Doe"
          />
          {errors.fullName && <span className="error-text">{errors.fullName.message}</span>}
        </div>

        <div className="mb-3">
          <label className="form-label text-muted">Age</label>
          <input 
            type="number"
            {...register('age', { required: 'Age is required', min: { value: 18, message: 'Must be at least 18' } })}
            className={`form-control-custom ${errors.age ? 'border-danger' : ''}`}
            placeholder="25"
          />
          {errors.age && <span className="error-text">{errors.age.message}</span>}
        </div>

        <button type="submit" className="btn-premium w-100">Register</button>
      </form>
    </div>
  );
};

export default ThirdPartyValidation;
