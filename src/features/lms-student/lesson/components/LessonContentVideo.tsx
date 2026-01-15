'use client';

import type React from 'react';
import type { IContentVideo } from '@/types/Course';
import { useEffect } from 'react';
import { useCourseTranslation } from '@/hooks/useTranslation';
import FallBackEmpty from '@/shared/FallBackEmpty';

interface LessonContentVideoProps {
  content: IContentVideo | null;
  setIsCompleteLesson: React.Dispatch<React.SetStateAction<boolean>>;
}

const LessonContentVideo: React.FC<LessonContentVideoProps> = ({ content, setIsCompleteLesson }) => {
  const { t } = useCourseTranslation();
  useEffect(() => {
    setIsCompleteLesson(true);

    return () => {
      setIsCompleteLesson(false);
    };
  }, []);
  if (content === null) {
    return <FallBackEmpty message={t('fallback.empty')} />;
  }
  return (
    <div className="space-y-4">
      <div className="aspect-video bg-black rounded-lg overflow-hidden">
        <video
          src={content?.url || ''}
          controls
          className="w-full h-full"
          // poster="/video-thumbnail.png"
        >
          {t('chat.browser_no_video')}
        </video>
      </div>
    </div>
  );
};

export default LessonContentVideo;
