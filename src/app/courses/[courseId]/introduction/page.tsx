'use client';
import { useAuth } from '@/contexts/AuthContext';
import CourseIntroduction from '@/features/lms-student/courses/courses-detail/components/CourseIntroduction';
import { getLoginCookies } from '@/utils/auth/handleCookies';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

const CourseIntroductionPage = () => {
  const router = useRouter();
  const { userGoogleInfo } = useAuth();
  const path = usePathname();

  const userCookie = getLoginCookies();
  const isAuthenticated = userGoogleInfo && userCookie;

  useEffect(() => {
    if (!isAuthenticated) {
      if (path) {
        localStorage.setItem('redirect_after_login', path);
      }
      router.push('/login');
      return;
    }

    const savedPath = localStorage.getItem('redirect_after_login');
    if (savedPath) {
      localStorage.removeItem('redirect_after_login'); 
    }
  }, [isAuthenticated, router, path]);

  return (
    <div>
      <CourseIntroduction />
    </div>
  );
};

export default CourseIntroductionPage;
