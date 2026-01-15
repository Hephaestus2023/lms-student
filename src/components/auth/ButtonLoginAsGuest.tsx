'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const ButtonLoginAsGuest = () => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { signInAsGuest } = useAuth();

  const handleGuestSignIn = async () => {
    try {
      setIsLoading(true);
      await signInAsGuest();
      router.push('/');
    } catch (error) {
      console.log('Error: ', error);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleGuestSignIn}
      disabled={isLoading}
      className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900"></div>
      ) : (
        <div className="flex gap-2 items-center">
          <User />
          <span>Login as Guest</span>
        </div>
      )}
    </button>
  );
};

export default ButtonLoginAsGuest;
