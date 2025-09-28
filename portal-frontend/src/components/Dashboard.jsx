import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const Dashboard = () => {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/v1/userInfo`, {
          method: 'GET',
          credentials: 'include', // Include cookies for auth
        });

        const result = await response.json();

        if (response.ok) {
          setUserInfo(result);
        } else {
          toast.error(result.message || 'Failed to fetch user info.', {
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

    fetchUserInfo();
  }, []);

  return (
    <div className="flex justify-center w-full h-screen items-center bg-purple-darker">
      <div className="max-w-2xl mx-auto py-8 px-6 rounded-lg shadow-xl bg-purple-medium text-purple-darker">
        <h2 className="text-3xl font-bold mb-6 select-none text-center">Welcome to Your Dashboard</h2>
        {userInfo ? (
          <div className="space-y-6">
            <div className="p-6 border rounded-lg shadow-md bg-white text-purple-dark">
              <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <p><strong>Email:</strong> {userInfo.email}</p>
                <p><strong>First Name:</strong> {userInfo.firstName}</p>
                <p><strong>Last Name:</strong> {userInfo.lastName}</p>
                <p><strong>Phone:</strong> {userInfo.phone}</p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-600">Loading user information...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;