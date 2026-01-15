'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { getLoginCookies } from '@/utils/auth/handleCookies';
import { ButtonLoginWithGoogle } from '@/components/auth/ButtonLoginWithGoogle';
import ButtonLoginAsGuest from '@/components/auth/ButtonLoginAsGuest';

export default function LoginPage() {
  const router = useRouter();
  const { userGoogleInfo } = useAuth();

  // Check for user authentication
  const userCookie = getLoginCookies();
  const isAuthenticated = userGoogleInfo && userCookie;

  useEffect(() => {
    if (isAuthenticated) {
      // 1. Check xem có path cần redirect không
      const redirectPath = localStorage.getItem('redirect_after_login');

      if (redirectPath) {
        localStorage.removeItem('redirect_after_login'); 
        router.push(redirectPath);
      } else {
        router.push('/courses');
      }
    }
  }, [isAuthenticated, router]);

  // If authenticated, show loading while redirecting
  if (isAuthenticated) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center h-full">
      <div className="bg-gray-100 rounded-2xl shadow-2xl border border-white/10 backdrop-blur-sm">
        <div className="p-8 sm:p-10">
          <div className="flex flex-col items-center text-center gap-3 mb-6">
            <h1 className="text-2xl sm:text-3xl font-semibold">Welcome back</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Sign in securely with Google</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <ButtonLoginWithGoogle />
              {/* <ButtonLoginAsGuest /> */}
            </div>

            <p className="text-center text-xs text-muted-foreground">
              By continuing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
