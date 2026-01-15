import { Play, FileTextIcon, HelpCircle, Briefcase } from 'lucide-react';
import type { LessonStatus, LessonType } from '@/types/Course';
import { UICourse } from '@/services/courses/handleCourse';

export const lessonIconFor = (type: LessonType) => {
  switch (type) {
    case 'VIDEO':
      return <Play className="w-4 h-4" />;
    case 'CONTENT':
      return <FileTextIcon className="w-4 h-4" />;
    case 'QUIZ':
      return <HelpCircle className="w-4 h-4" />;
    case 'ASSIGNMENT':
      return <Briefcase className="w-4 h-4" />;
    default:
      return <FileTextIcon className="w-4 h-4" />;
  }
};

export const lessonColorFor = (type: LessonType) => {
  switch (type) {
    case 'VIDEO':
      return 'text-blue-600';
    case 'CONTENT':
      return 'text-green-600';
    case 'QUIZ':
      return 'text-purple-600';
    case 'ASSIGNMENT':
      return 'text-orange-600';
    default:
      return 'text-gray-600';
  }
};

export const isLessonAccessible = (lesson: { status?: LessonStatus }) => {
  return lesson.status !== 'NOT_STARTED';
};

export function getLessonIdByIndex(course: UICourse, chapterIndex: number, lessonIndex: number) {
  return course.chapters?.[chapterIndex]?.lessons?.[lessonIndex]?.id ?? null;
}

export function isValidLessonId(course: UICourse, id: string) {
  return course.chapters.some((chapter) => chapter.lessons.some((lesson) => lesson.id === id));
}

export function isValidOverviewId(course: UICourse, id: string) {
  if (!id.startsWith('overview-')) return false;
  const chId = id.slice('overview-'.length);
  return course.chapters.some((c) => c.id === chId);
}

export function makeOverviewId(chapterId: string) {
  return `overview-${chapterId}`;
}
