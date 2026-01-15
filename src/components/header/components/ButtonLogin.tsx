'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

const ButtonLogin = () => {
  const router = useRouter();

  const handleNavigateToLogin = () => {
    router.push('/login');
  };

  return (
    <button
      onClick={handleNavigateToLogin}
      className="text-white bg-gradient-to-r from-[#b39cf4] via-[#4aa6ff] to-[#4aa6ff] px-4 py-2 rounded-lg transition-colors"
    >
      Login
    </button>
  );
};

export default ButtonLogin;
