import React from 'react';
import { useForm } from 'react-hook-form';

const ThirdPartyValidation = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ mode: 'onChange' });

  const onSubmit = (data) => {
    alert(`Form submitted with: ${JSON.stringify(data)}`);
    reset();
  };

  return (
    <div>
      <h2>7. 3rd Party Validation (React Hook Form)</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input {...register('fullName', { required: 'Required', minLength: { value: 4, message: 'Min length 4' } })} className="form-control" />
          {errors.fullName && <div className="text-danger mt-1">{errors.fullName.message}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label">Age</label>
          <input type="number" {...register('age', { required: 'Required', min: { value: 18, message: 'Must be 18+' } })} className="form-control" />
          {errors.age && <div className="text-danger mt-1">{errors.age.message}</div>}
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
};

export default ThirdPartyValidation;
