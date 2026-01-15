'use client';
import type React from 'react';
import { useMemo, useState, useEffect } from 'react';
import { BookOpen, ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { UIChapter, UILessonWithStatus } from '@/services/courses/handleCourse';
import ChapterHeaderLearning from './ChapterHeader';
import LessonItemLearning from './LessonItem';
import { useQuery } from '@tanstack/react-query';
import type { ICourse } from '@/types/Course';
import { useParams } from 'next/navigation';
import { getFullCourseById } from '@/services/courses/courseServices';
import { useCourseTranslation } from '@/hooks/useTranslation';

interface CourseLearningSidebarProps {
  openSidebar: boolean;
  currentItemId: string | null;
  handleSelectItem: (id: string) => void;
}

const CourseLearningSidebar: React.FC<CourseLearningSidebarProps> = ({
  openSidebar,
  currentItemId,
  handleSelectItem,
}) => {
  const params = useParams();

  const { t: tCourse } = useCourseTranslation();
  const courseId = params.courseId as string;
  const {
    data: course,
    isLoading,
    refetch,
  } = useQuery<ICourse, Error>({
    queryKey: ['course', courseId],
    queryFn: () => getFullCourseById(courseId),
    staleTime: 120_000,
  });

  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  let currentChapterIndex = 0;
  const isOverview = currentItemId !== null && currentItemId.includes('overview');
  if (currentItemId && course) {
    if (!isOverview) {
      currentChapterIndex = course.chapters.findIndex((chapter) =>
        chapter.lessons.some((lesson) => lesson.id === currentItemId)
      );
    } else {
      const chapterId = currentItemId.replace('overview-', '');
      currentChapterIndex = course.chapters.findIndex((chapter) => chapter.id === chapterId);
    }
  }

  useEffect(() => {
    if (!course?.chapters) return;

    const initialState: Record<string, boolean> = {};
    course.chapters.forEach((chapter, index) => {
      initialState[chapter.id] = index === currentChapterIndex;
    });
    setExpandedChapters(initialState);
  }, [course?.chapters, currentChapterIndex]);

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const listView = useMemo(() => {
    if (!course) return null;

    const chapters = course.chapters as UIChapter[];
    return (
      <div className="p-3 space-y-4 ">
        {chapters.map((chapter, chapterIndex) => {
          const chapterLocked = !chapter.is_unlock;
          const overviewId = `overview-${chapter.id}`;
          const isExpanded = expandedChapters[chapter.id];

          return (
            <div key={chapter.id} className="space-y-2">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => toggleChapter(chapter.id)}>
                <div className="flex-1 min-w-0 overflow-hidden">
                  <ChapterHeaderLearning
                    chapter={chapter}
                    chapterIndex={chapterIndex}
                    currentChapterIndex={currentChapterIndex}
                  />
                </div>

                <div className="flex-shrink-0 py-[30px] hover:border-gray-400 h-full rounded-md">
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-gray-500 transition-transform" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-500 transition-transform" />
                  )}
                </div>
              </div>

              {isExpanded && (
                <div className="space-y-1 ml-2">
                  {/* Overview item */}
                  <button
                    onClick={() => {
                      if (!chapterLocked) handleSelectItem(overviewId);
                    }}
                    disabled={chapterLocked}
                    className={cn(
                      'w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 group',
                      'hover:bg-blue-50 hover:shadow-sm border border-transparent hover:border-blue-200',
                      chapterLocked && 'opacity-60 cursor-not-allowed',
                      currentItemId === overviewId
                        ? 'bg-blue-100 border-blue-300 text-blue-900 shadow-sm'
                        : 'text-gray-700 hover:text-blue-700'
                    )}
                    aria-disabled={chapterLocked}
                  >
                    <span className="flex-shrink-0 text-blue-600">
                      <BookOpen className="w-4 h-4" />
                    </span>
                    <div className="flex-1 min-w-0 overflow-hidden">
                      <p className="text-sm font-medium truncate">{tCourse('chapters.chapter_overview')}</p>
                    </div>
                    <ChevronRight className="flex-shrink-0 w-4 h-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
                  </button>

                  {/* Lesson items */}
                  {chapter.lessons.map((lesson: UILessonWithStatus, lessonIndex: number) => {
                    const isLocked = !chapter.is_unlock;

                    return (
                      <LessonItemLearning
                        key={lesson.id}
                        isUnlock={chapter.is_unlock}
                        lesson={lesson}
                        isActive={currentItemId === lesson.id}
                        chapterIndex={chapterIndex}
                        lessonIndex={lessonIndex}
                        onSelect={(ls) => {
                          if (!isLocked) handleSelectItem(ls.id);
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }, [course, currentItemId, expandedChapters]);

  if (isLoading && !course) return null;

  return (
    <>
      {/* Desktop sidebar */}
      {openSidebar && (
        <aside className="hidden md:flex lg:flex sticky top-1 w-80 h-[calc(100vh-140px)]  flex-shrink-0 border-l border-gray-200 bg-white">
          <div className="flex flex-col h-full bg-white w-full">
            <div className="flex-shrink-0 p-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <h2 className="font-semibold text-gray-900 text-sm">{tCourse('course_content')}</h2>
              </div>
              <h3 className="text-lg font-bold text-gray-900 line-clamp-2 leading-tight">{course?.title ?? ''}</h3>
            </div>

            <div className="flex-1 overflow-y-auto scroll-smooth">{listView}</div>
          </div>
        </aside>
      )}
    </>
  );
};

export default CourseLearningSidebar;
