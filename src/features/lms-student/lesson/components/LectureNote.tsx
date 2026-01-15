'use client';

import type React from 'react';
import { BookOpen } from 'lucide-react';
import MarkdownContent from '@/shared/MarkdownContent';

interface LectureNoteProps {
  chapterIndex: number;
  title: string;
  content: string;
}

const LectureNote: React.FC<LectureNoteProps> = ({ chapterIndex, title, content }) => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <span>Bài {chapterIndex + 1}</span>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-5 h-5 text-orange-600" />
          <h1 className="text-2xl font-bold text-gray-900">Lecture Notes - {title}</h1>
        </div>
      </div>

      <div className="bg-white rounded-lg p-6">
        <MarkdownContent content={content} enableMarkdownStyles />
      </div>
    </div>
  );
};

export default LectureNote;
