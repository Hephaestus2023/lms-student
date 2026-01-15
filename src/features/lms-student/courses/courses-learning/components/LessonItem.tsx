'use client';
import { cn } from '@/lib/utils';
import type { UILesson, ILesson } from '@/types/Course';
import { lessonColorFor, lessonIconFor } from '@/utils/course/lessonUtils';

interface LessonItemLearningProps {
  lesson: UILesson | ILesson;
  isActive: boolean;
  chapterIndex: number;
  lessonIndex: number;
  isUnlock?: boolean;
  onSelect: (lesson: ILesson, chapterIndex: number, lessonIndex: number) => void;
}

export default function LessonItemLearning({
  lesson,
  isActive,
  chapterIndex,
  lessonIndex,
  isUnlock,
  onSelect,
}: LessonItemLearningProps) {
  const lessonType = (lesson as UILesson).type;
  const isViewed = (lesson as ILesson).is_viewed;

  return (
    <div className="relative group">
      <button
        onClick={(event) => {
          if (!isUnlock) {
            event.preventDefault();
            return;
          }
          onSelect(lesson as ILesson, chapterIndex, lessonIndex);
        }}
        className={cn(
          'w-full flex items-center gap-3 p-3 rounded-md text-left transition-all duration-200 group',
          'hover:bg-blue-50 hover:shadow-sm border border-transparent hover:border-blue-200',
          isActive ? 'bg-blue-100 border-blue-300 shadow-sm' : 'text-gray-700',
          isViewed && !isActive && 'bg-green-50',
          !isUnlock && 'opacity-60 cursor-not-allowed'
        )}
      >
        {/* Icon loại bài học */}
        <span className={cn('flex-shrink-0 transition-colors', lessonColorFor(lessonType))}>
          {lessonIconFor(lessonType)}
        </span>

        {/* Nội dung */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{lesson.title}</p>
          <p className="text-xs text-gray-500 capitalize mt-0.5">{lessonType?.toLowerCase?.()}</p>
        </div>

        {/* Đánh dấu đã xem */}
        {isViewed && (
          <span className="flex-shrink-0 text-green-500">
            <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.3 7.3-5 5a1 1 0 0 1-1.4 0l-2-2a1 1 0 0 1 1.4-1.4l1.3 1.29 4.3-4.29a1 1 0 0 1 1.4 1.4Z"
              />
            </svg>
          </span>
        )}
      </button>
    </div>
  );
}
