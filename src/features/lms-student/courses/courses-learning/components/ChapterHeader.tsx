'use client';
import type React from 'react';
import { CheckCircle, Lock } from 'lucide-react';
import type { UIChapter } from '@/services/courses/handleCourse';
import { formatDate } from '@/utils/format/dateUtils';
import { useCourseTranslation } from '@/hooks/useTranslation';
import { useEffect } from 'react';

interface ChapterHeaderLearningProps {
  chapter: UIChapter;
  chapterIndex: number;
  currentChapterIndex: number;
}

const ChapterHeaderLearning: React.FC<ChapterHeaderLearningProps> = ({
  chapter,
  chapterIndex,
  currentChapterIndex,
}) => {
  const { t: tCourse } = useCourseTranslation();

  const getStatusIcon = () => {
    if (chapter.is_unlock) {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    } else {
      return <Lock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    if (chapter.is_unlock) {
      if (chapter.order === currentChapterIndex + 1) {
        return ' bg-blue-50 border-blue-200';
      } else {
        return ' border-gray-200';
      }
    }
    return 'text-gray-500 bg-gray-50 border-gray-200';
  };

  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg border ${getStatusColor()}`}>
      {getStatusIcon()}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-sm truncate">
          {tCourse('chapters.chapter')} {chapterIndex + 1}: {chapter.title}
        </h3>
        <div className="">
          <p className={`text-xs ${chapter.type === 'NORMAL' ? 'text-theme-text-active' : 'text-rose-600'}`}>
            {chapter.type === 'NORMAL' ? tCourse('courses_learn.lesson') : tCourse('courses_learn.quiz')}
          </p>
          <p className="text-xs opacity-75 mt-0.5">
            {chapter.lessons.length} {tCourse('chapters.session')}
          </p>

          {!chapter.is_unlock && (
            <p className="text-xs opacity-75 mt-0.5">
              {tCourse('chapters.schedule_open', { day: formatDate(String(chapter.day_unlock)) })}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChapterHeaderLearning;
