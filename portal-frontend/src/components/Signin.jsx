import React, { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL
const Signin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(BACKEND_URL+'/api/v1/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        credentials : 'include'
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('Signin successful! Redirecting to dashboard...',{
          theme: 'dark',
          autoClose: 1200,
          pauseOnHover: false,
        });
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 2000);
      } else {
        toast.error(result.message || 'Signin failed.',{
          theme: 'dark',
          autoClose: 1200,
          pauseOnHover: false,
        });
      }
    } catch (error) {
      toast.error('An error occurred. Please try again later.',{
        theme: 'dark',
        autoClose: 1200,
        pauseOnHover: false,
      });
    }
  };

  return (
    <div className='flex justify-center w-full h-screen items-center bg-purple-darker'>

      <div className="max-w-lg mx-auto py-8 px-6 rounded-lg shadow-xl bg-white flex-grow-1 text-purple-darker " >
        <h2 className="text-2xl font-bold mb-4 select-none ">Signin</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1 select-none">Email</label>
            <Input
              placeholder = "abc@gmail.com"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1 select-none">Password</label>
            <Input
              placeholder = "12345678"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <div className='w-full flex justify-center mb-8'>
            <Button type="submit" text = "Signin"></Button>
          </div>
        </form>
        <div className="select-none flex justify-center text-black text-sm">
          <p>New User? Signup&nbsp;</p>
          <Link to="/signup"> <span className='underline text-purple-darker'>here</span></Link>
        </div>
      </div>
    </div>

  );
};

export default Signin;