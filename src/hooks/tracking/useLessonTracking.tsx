'use client';

import { useEffect, useRef } from 'react';
import { logFirebaseEvent } from '@/config/firebase/firebaseConfig';
import { auth } from '@/config/firebase/firebaseConfig';
import { sendTracking } from '@/services/courses/courseTracking';
import { useParams } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';

type useLessonTrackingOptions = {
  lessonId: string;
  lessonTitle: string;
  chapterId: string;
  chapterTitle: string;
  trackReadingTime?: boolean;
  thresholds?: number[];
  enabled?: boolean;
};

export function useLessonTracking(containerRef: React.RefObject<HTMLElement>, opts: useLessonTrackingOptions): void {
  const { lessonId, lessonTitle, chapterId, chapterTitle, trackReadingTime = true, enabled = true } = opts;

  const maxDepthRef = useRef<number>(0);
  const readingTimeMsRef = useRef<number>(0);
  const idleRef = useRef<boolean>(false);
  const lastActiveTsRef = useRef<number>(Date.now());

  const hasFlushedRef = useRef<boolean>(false);

  const params = useParams();
  const courseId = params?.courseId as string;

  const queryClient = useQueryClient();

  useEffect(() => {
    if (!enabled) return;

    // reset cờ mỗi khi lessonId đổi (mount mới)
    hasFlushedRef.current = false;

    const markActive = (): void => {
      lastActiveTsRef.current = Date.now();
      idleRef.current = false;
    };

    const isTabVisible = (): boolean => (typeof document !== 'undefined' ? !document.hidden : true);

    const handleVisibilityChange = (): void => {
      if (isTabVisible()) {
        lastActiveTsRef.current = Date.now();
        idleRef.current = false;
      }
    };

    let intervalId: number | undefined;
    if (trackReadingTime) {
      intervalId = window.setInterval(() => {
        if (!isTabVisible()) return;
        const IDLE_TIMEOUT_MS = 20_000;
        const now = Date.now();
        if (now - lastActiveTsRef.current > IDLE_TIMEOUT_MS) {
          idleRef.current = true;
        }
        if (!idleRef.current) {
          readingTimeMsRef.current += 1000;
        }
      }, 1000);
    }

    window.addEventListener('mousemove', markActive, { passive: true });
    window.addEventListener('keydown', markActive);
    window.addEventListener('touchstart', markActive, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const flushOnce = () => {
      if (hasFlushedRef.current) return;
      hasFlushedRef.current = true;

      void logFirebaseEvent('lesson_read_time', {
        lesson_id: lessonId,
        lesson_title: lessonTitle,
        chapter_id: chapterId,
        chapter_title: chapterTitle,
        max_depth_percent: Math.round(maxDepthRef.current),
        duration_ms: readingTimeMsRef.current,
        user_id: auth.currentUser?.uid,
      });

      // gửi server
      try {
        if (readingTimeMsRef.current > 0) {
          sendTracking(courseId, lessonId, readingTimeMsRef.current);
          queryClient.invalidateQueries({ queryKey: ['course', courseId] });
        }
      } catch {}
    };

    window.addEventListener('pagehide', flushOnce);
    window.addEventListener('beforeunload', flushOnce);

    return () => {
      window.removeEventListener('mousemove', markActive as EventListener);
      window.removeEventListener('keydown', markActive as EventListener);
      window.removeEventListener('touchstart', markActive as EventListener);
      document.removeEventListener('visibilitychange', handleVisibilityChange as EventListener);
      if (intervalId) clearInterval(intervalId);
      window.removeEventListener('pagehide', flushOnce);
      window.removeEventListener('beforeunload', flushOnce);

      flushOnce();
    };
  }, [enabled, trackReadingTime, lessonId, lessonTitle, chapterId, chapterTitle, courseId]);
}
