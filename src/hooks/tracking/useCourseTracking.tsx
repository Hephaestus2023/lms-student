'use client';

import { useEffect } from 'react';
import { logFirebaseEvent, auth } from '@/config/firebase/firebaseConfig';
import { sendTracking } from '@/services/courses/courseTracking';

export function useCourseTracking(courseId: string) {
  useEffect(() => {
    if (!courseId) return;
    void logFirebaseEvent('course_access', {
      course_id: courseId,
      user_id: auth.currentUser?.uid,
      ts: Date.now(),
    });
    sendTracking(courseId);
  }, [courseId]);
}
