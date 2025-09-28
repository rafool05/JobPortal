import React, { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Link, UNSAFE_RSCDefaultRootErrorBoundary } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
const Signup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.])[A-Za-z\d@$!%*?&.]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!validatePassword(formData.password)){
      toast.error("Password should contain a minimum of 8 characters, 1 Uppercase, 1 Lowercase, 1 Digit and 1 Special Case",{
        theme : "dark",
        autoClose : 1200,
        pauseOnHover : false
      })
      return
    }    
    try {
      const response = await fetch(BACKEND_URL+'/api/v1/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Signup successful!', {
          theme: 'dark',
          autoClose: 1200,
          pauseOnHover: false,
        });
      } else {
        toast.error(result.message || 'Signup failed.', {
          theme: 'dark',
          autoClose: 1200,
          pauseOnHover: false,
        });
      }
    } catch (error) {
      toast.error('An error occurred. Please try again later.', {
        theme: 'dark',
        autoClose: 1200,
        pauseOnHover: false,
      });
    }
  };

  return (
    <div className="flex justify-center w-full h-screen items-center bg-purple-darker">
      <div className="max-w-lg mx-auto py-8 px-6 rounded-lg shadow-xl bg-white flex-grow-1 text-purple-darker">
        <h2 className="text-2xl font-bold mb-4 select-none">Signup</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1 select-none">Email</label>
            <Input
              placeholder="abc@gmail.com"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1 select-none">Password</label>
            <Input
              placeholder="12345678"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1 select-none">First Name</label>
            <Input
              placeholder="John"
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm font-medium mb-1 select-none">Last Name</label>
            <Input
              placeholder="Doe"
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1 select-none">Phone</label>
            <Input
              placeholder="123-456-7890"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div className="w-full flex justify-center mb-8">
            <Button type="submit" text="Signup"></Button>
          </div>
        </form>
        <div className="select-none flex justify-center text-black text-sm">
          <p>Coming Back? Signin&nbsp;</p>
          <Link to="/signin"> <span className='underline text-purple-darker'>here</span></Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;