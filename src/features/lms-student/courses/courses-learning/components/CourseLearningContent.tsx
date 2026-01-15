'use client';
import type React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import LessonContent from '@/features/lms-student/lesson/LessonContent';
import { useQueryClient } from '@tanstack/react-query';
import { CompleteLocalCourse, setLocalCourseProgress } from '@/services/courses/courseUpdateService';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { ICourse, ILesson } from '@/types/Course';
import { useCourseTranslation } from '@/hooks/useTranslation';
import OverviewContent from '@/features/lms-student/lesson/components/OverviewContent';

interface ICoursesLearningContentProps {
  currentItemId: string;
  handleSelectItem: (id: string) => void;
  course: ICourse;
}

const QUERY_KEYS = {
  courseState: ['courseState'],
  localKey: (courseId: string) => ['localCourseState', courseId],
};

const CourseLearningContent: React.FC<ICoursesLearningContentProps> = ({ currentItemId, handleSelectItem, course }) => {
  const queryClient = useQueryClient();
  const [isCompeteLesson, setIsCompeteLesson] = useState<boolean>(false);

  const { userGoogleInfo } = useAuth();
  const { t: tCourse } = useCourseTranslation();

  const isGuest = userGoogleInfo?.isAnonymous;

  //find current chapter and lesson
  let currentChapterIndex = 0;
  const isOverview = currentItemId !== null && currentItemId.includes('overview');
  if (!isOverview) {
    currentChapterIndex = course.chapters.findIndex((chapter) =>
      chapter.lessons.some((lesson) => lesson.id === currentItemId)
    );
  } else {
    const chapterId = currentItemId.replace('overview-', '');
    currentChapterIndex = course.chapters.findIndex((chapter) => chapter.id === chapterId);
  }

  const currentChapter = course.chapters[currentChapterIndex];

  const currentLesson =
    currentItemId && !isOverview && currentChapter.lessons.find((lesson: ILesson) => lesson.id === currentItemId);

  //find next and prev lesson, complete status
  const canNext = isCompeteLesson || isOverview;
  const canPrev = !!currentLesson && !(currentLesson.order === 1 && currentChapter.order === 1);
  const isFinalLessonOfChapter = currentLesson && currentLesson.order === currentChapter.lessons.length;

  const isFinalChapter = currentChapterIndex === course.chapters.length - 1;

  const handleNextLesson = async () => {
    if (!canNext) return;

    try {
      if (isOverview) {
        const firstId = currentChapter?.lessons?.[0]?.id;
        if (firstId) handleSelectItem(firstId);
        return;
      }
      if (isFinalLessonOfChapter) {
        const nextChapter = course.chapters[currentChapterIndex + 1];
        const nextId = nextChapter?.lessons?.[0]?.id;

        handleSelectItem(nextId);
        return;
      }
      if (currentLesson) {
        const nextLesson = currentChapter.lessons[currentLesson.order];
        const nextId = nextLesson?.id;
        if (!nextId) return;

        handleSelectItem(nextId);
      }
    } catch (error) {
      console.log('Error updating progress', error);
      handleSelectItem(currentItemId);
    }
  };
  const handlePrevLesson = async () => {
    if (!canPrev) return;
    if (currentChapter.order > 1 && currentLesson.order === 1) {
      const prevChapter = course.chapters[currentChapterIndex - 1];
      const prevId = prevChapter.lessons?.[prevChapter.lessons.length - 1].id;
      handleSelectItem(prevId);
      return;
    }
    const prevLesson = currentChapter.lessons[currentLesson.order - 2];
    handleSelectItem(prevLesson.id);
  };

  const handleCompleteCourse = async () => {
    if (currentItemId) {
      if (isGuest) {
        const lessonState = CompleteLocalCourse(course, currentChapter.id, currentItemId);
        if (lessonState) {
          await setLocalCourseProgress(course.id, lessonState);
          queryClient.setQueryData(QUERY_KEYS.localKey(course.id), lessonState);
        }
      }
    }
  };

  return (
    <main className="flex-1 flex flex-col min-w-0 bg-white">
      <div className="scroll-smooth">
        {currentItemId !== null ? (
          isOverview ? (
            <OverviewContent chapter={currentChapter} />
          ) : currentLesson ? (
            <LessonContent
              lesson={currentLesson}
              chapter={currentChapter}
              lessonIndex={currentLesson ? currentLesson.order : 0}
              setIsCompleteLesson={setIsCompeteLesson}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-lg">
              {tCourse('chat.select_lesson')}
            </div>
          )
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500 text-lg">
            {tCourse('chat.select_lesson')}
          </div>
        )}
      </div>

      <div className="flex-shrink-0 bg-white border-t border-b border-gray-200 p-4 shadow-xs">
        <div className="flex justify-center items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevLesson}
            disabled={!canPrev}
            className="flex items-center gap-2 min-w-[80px] disabled:opacity-50 bg-transparent"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{tCourse('courses_learn.previous')}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (isFinalLessonOfChapter && isFinalChapter && isGuest) {
                handleCompleteCourse();
              }
              handleNextLesson();
            }}
            // disabled={!canNext}
            className={`flex items-center gap-2 min-w-[80px] disabled:opacity-50 bg-transparent ${
              isFinalLessonOfChapter ? 'border-green-500' : ''
            }`}
          >
            <span className="hidden sm:inline">
              {isFinalLessonOfChapter && isFinalChapter
                ? tCourse('courses_learn.complete')
                : tCourse('courses_learn.next')}
            </span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </main>
  );
};

export default CourseLearningContent;
