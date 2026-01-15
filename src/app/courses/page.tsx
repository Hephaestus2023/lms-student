'use client';

import { useAuth } from '@/contexts/AuthContext';
import CoursesManagement from '@/features/lms-student/courses/courses-management/CourseManagement';
import { getLoginCookies } from '@/utils/auth/handleCookies';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function CourseManagementPage() {
  const router = useRouter();
  const { userGoogleInfo } = useAuth();
  const path = usePathname();

  // Check for user authentication
  const userCookie = getLoginCookies();
  const isAuthenticated = userGoogleInfo && userCookie;

  useEffect(() => {
    if (!isAuthenticated) {
      console.log(path);

      router.push('/login');
    }
  }, [isAuthenticated, router, path]);

  return (
    <div className="p-6 bg-theme-primary">
      <div className="max-w-7xl mx-auto">
        <CoursesManagement />
      </div>
    </div>
  );
}
