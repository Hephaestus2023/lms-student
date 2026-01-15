import { useCourseTranslation } from '@/hooks/useTranslation';
import MarkdownContent from '@/shared/MarkdownContent';
import { IChapter } from '@/types/Course';
import { BookOpen } from 'lucide-react';
import React from 'react';

interface OverviewContentProps {
  chapter: IChapter;
}

const OverviewContent = ({ chapter }: OverviewContentProps) => {
  const { t: tCourse } = useCourseTranslation();
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <span>
            {tCourse('chapters.chapter')} {chapter.order}
          </span>
          <span>•</span>
          <span>{tCourse('chapters.chapter_overview')} </span>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-blue-700" />
          <h1 className="text-2xl font-bold text-gray-900">{chapter.title}</h1>
        </div>
      </div>
      <div className="bg-white rounded-lg space-y-6">
        <MarkdownContent content={chapter.overview} />
      </div>
    </div>
  );
};

export default OverviewContent;
