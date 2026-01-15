'use client';

import React, { useEffect, useRef, useState } from 'react';
import { LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useAccountInfo } from '@/contexts/AccountContext';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useCommonTranslation } from '@/hooks/useTranslation';

export default function HeaderMenuDropdown() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const { t: tCommon } = useCommonTranslation();
  const { userGoogleInfo, logOut } = useAuth();
  const { clearUser } = useAccountInfo();
  const queryClient = useQueryClient();
  const router = useRouter();
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const handleLogout = () => {
    setOpen(false);
    clearUser();
    logOut();

    queryClient.clear();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
    }

    router.push('/login');
  };

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="cursor-pointer hover:ring-2 hover:ring-blue-300 rounded-full transition-all"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Open user menu"
      >
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20">
          {userGoogleInfo?.photoURL ? (
            <img
              src={userGoogleInfo.photoURL}
              alt="Profile"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <UserIcon className="w-full h-full object-cover p-1.5 text-primary" />
          )}
        </div>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-50"
        >
          {/* User info */}
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-sm font-medium text-gray-900 truncate">{userGoogleInfo?.displayName || 'User'}</p>
            <p className="text-xs text-gray-500 truncate">{userGoogleInfo?.email || ''}</p>
          </div>

          <div className="py-1">
            <hr className="my-1 border-gray-100" />

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2 transition-colors"
              role="menuitem"
            >
              <LogOut className="w-4 h-4" />
              <span>{tCommon('auth.logout')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
