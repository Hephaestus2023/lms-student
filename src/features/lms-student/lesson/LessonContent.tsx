'use client';
import type React from 'react';
import type { ILesson, IChapter } from '@/types/Course';
import LessonContentVideo from './components/LessonContentVideo';
import LessonContentText from './components/LessonContentText';
import LessonContentQuiz from './components/LessonContentQuiz';
import LessonContentAssignment from './components/LessonContentAssignment';
import { useMemo } from 'react';
import { useLessonTracking } from '@/hooks/tracking/useLessonTracking';
import FallBackEmpty from '@/shared/FallBackEmpty';
import { useCourseTranslation } from '@/hooks/useTranslation';

interface LessonContentProps {
  lesson: ILesson;
  chapter: IChapter;
  lessonIndex: number;
  setIsCompleteLesson: React.Dispatch<React.SetStateAction<boolean>>;
}

const LessonContent: React.FC<LessonContentProps> = ({ lesson, chapter, setIsCompleteLesson }) => {
  const { t } = useCourseTranslation();
  const pageRef = { current: null } as React.RefObject<HTMLElement>;

  const trackingOpts = useMemo(
    () => ({
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      trackReadingTime: true,
      thresholds: [25, 50, 75, 100],
      enabled: true,
    }),
    [lesson.id, lesson.title, chapter.id, chapter.title]
  );

  useLessonTracking(pageRef, trackingOpts);

  let contentEl: React.ReactNode;

  if (lesson) {
    switch (lesson.type) {
      case 'VIDEO':
        contentEl = <LessonContentVideo content={lesson.content} setIsCompleteLesson={setIsCompleteLesson} />;
        break;
      case 'CONTENT':
        contentEl = <LessonContentText content={lesson.content} setIsCompleteLesson={setIsCompleteLesson} />;
        break;
      case 'QUIZ':
        contentEl = (
          <LessonContentQuiz quizId={lesson.id} content={lesson.content} setIsCompleteLesson={setIsCompleteLesson} />
        );
        break;
      case 'ASSIGNMENT':
        contentEl = (
          <LessonContentAssignment
            assignmentId={lesson.id}
            content={lesson.content}
            setIsCompleteLesson={setIsCompleteLesson}
          />
        );
        break;
      default:
        contentEl = <FallBackEmpty message={t('fallback.empty')} />;
    }
  }
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-2xl font-bold text-gray-900">{lesson.title}</h1>
        </div>
      </div>
      <div className="bg-white rounded-lg">{contentEl}</div>
    </div>
  );
};

export default LessonContent;
