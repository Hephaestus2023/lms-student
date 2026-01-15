'use client';

import type React from 'react';
import type { IContentText } from '@/types/Course';
import MarkdownContent from '@/shared/MarkdownContent';
import { useEffect } from 'react';

interface LessonContentTextProps {
  content: IContentText;
  setIsCompleteLesson: React.Dispatch<React.SetStateAction<boolean>>;
}

const LessonContentText: React.FC<LessonContentTextProps> = ({ content, setIsCompleteLesson }) => {
  useEffect(() => {
    if (content) {
      setIsCompleteLesson(true);
    }
    return () => {
      setIsCompleteLesson(false);
    };
  }, []);

  return (
    <div className="prose max-w-none">
      <MarkdownContent content={content.content} enableMarkdownStyles />
    </div>
  );
};

export default LessonContentText;
