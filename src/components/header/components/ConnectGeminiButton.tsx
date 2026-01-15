'use client';

import { getVerifyUrl } from '@/utils/auth/handleGeminiToken';
import React from 'react';

interface ConnectGeminiButtonProps {
  className?: string;
}

export default function ConnectGeminiButton({ className }: ConnectGeminiButtonProps) {
  const handleConnectGemini = async () => {
    try {
      const res = await getVerifyUrl();
      if (res && typeof res === 'string') {
        window.location.href = res;
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button
      onClick={handleConnectGemini}
      className={`relative inline-flex items-center gap-2 h-9 px-3 rounded-md transition-all duration-200 shadow-sm hover:shadow
        text-white bg-gradient-to-r from-[#b39cf4] via-[#4aa6ff] to-[#4aa6ff] ${className || ''}`}
    >
      <span className="text-xs font-medium">Connect Gemini</span>
    </button>
  );
}
