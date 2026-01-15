import { useAccountInfo } from '@/contexts/AccountContext';
import { useCourseTranslation } from '@/hooks/useTranslation';
import { IContentAssignment, IContentQuiz } from '@/types/Course';
import { formatDurationSeconds } from '@/utils/format/dateUtils';
import { Hourglass, Play } from 'lucide-react';
import React from 'react';

interface LessonLockerProps {
  content: IContentQuiz | IContentAssignment;
  handleStart: () => void;
}

const LessonLocker = ({ content, handleStart }: LessonLockerProps) => {
  const { t: tCourse } = useCourseTranslation();
  const { requestConnect, user } = useAccountInfo();

  const durationSeconds = 'time_limit' in content ? content.time_limit : (content.deadline_hours ?? 0) * 3600;

  const handleStartLesson = () => {
    if (user && !user.is_connect_gemini) {
      requestConnect();
      return;
    }
    handleStart();
  };

  return (
    <div className="w-full max-w-xl mx-auto p-6 rounded-md border bg-white/70 shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-xl bg-blue-50">
          <Hourglass className="w-6 h-6 text-theme-text-active" />
        </div>
        <h2 className="text-xl font-semibold">{tCourse('quiz.start_quiz_title')}</h2>
      </div>

      <p className="text-sm text-gray-600 mb-4">
        {tCourse('quiz.time')}{' '}
        <span className="font-medium text-gray-900">{formatDurationSeconds(durationSeconds)}</span>
      </p>

      <ul className="text-sm text-gray-600 mb-5 list-disc pl-5 space-y-1">
        <li>{tCourse('quiz.desc_1')}</li>
        <li>{tCourse('quiz.desc_2')}</li>
      </ul>

      <div className="flex items-center justify-center gap-3">
        <button
          onClick={handleStartLesson}
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-theme-secondary text-white  active:scale-[0.98] transition"
        >
          <Play className="w-4 h-4" />
          {tCourse('quiz.start')}
        </button>
      </div>
    </div>
  );
};

export default LessonLocker;
