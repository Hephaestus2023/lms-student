import cloneDeep from 'lodash/cloneDeep';
import { ICourse, IChapter, ILesson, LessonStatus } from '@/types/Course';

export type ChapterStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';

export type UILessonWithStatus = ILesson & { status: LessonStatus };

export interface UIChapter extends IChapter {
  status: ChapterStatus;
  lessons: UILessonWithStatus[];
}

export type UICourse = ICourse & {
  ongoingChapterIndex: number;
  ongoingLessonIndex: number;
  chapters: UIChapter[];
};

export const handleCompleteExercise = (course: UICourse): UICourse => {
  if (!course) return course;

  const updatedCourse = cloneDeep(course);

  const { ongoingChapterIndex, ongoingLessonIndex } = updatedCourse;
  const chapter = updatedCourse.chapters[ongoingChapterIndex];
  if (!chapter) return updatedCourse;

  const lesson = chapter.lessons[ongoingLessonIndex];
  if (!lesson) return updatedCourse;

  if (lesson.status !== 'IN_PROGRESS') return updatedCourse;

  lesson.status = 'COMPLETED';

  return progressToNextExercise(updatedCourse, ongoingChapterIndex, ongoingLessonIndex);
};

const progressToNextExercise = (course: UICourse, chapterIndex: number, lessonIndex: number): UICourse => {
  const chapter = course.chapters[chapterIndex];
  if (!chapter) return course;

  const nextLessonIndex = lessonIndex + 1;

  if (nextLessonIndex < chapter.lessons.length) {
    unlockNextLesson(course, chapterIndex, nextLessonIndex);
  } else {
    chapter.status = 'COMPLETED';
    progressToNextChapter(course, chapterIndex);
  }

  return course;
};

const unlockNextLesson = (course: UICourse, chapterIndex: number, lessonIndex: number) => {
  const chapter = course.chapters[chapterIndex];
  const nextLesson = chapter?.lessons?.[lessonIndex];
  if (!chapter || !nextLesson) return;

  nextLesson.status = 'IN_PROGRESS';
  course.ongoingLessonIndex = lessonIndex;
};

const progressToNextChapter = (course: UICourse, chapterIndex: number) => {
  const nextChapterIndex = chapterIndex + 1;

  if (nextChapterIndex < course.chapters.length) {
    const nextChapter = course.chapters[nextChapterIndex];
    if (!nextChapter) return;

    nextChapter.status = 'IN_PROGRESS';
    course.ongoingChapterIndex = nextChapterIndex;

    if (nextChapter.lessons?.length > 0) {
      nextChapter.lessons[0].status = 'IN_PROGRESS';
      course.ongoingLessonIndex = 0;
    }
  } else {
    const lastIdx = course.chapters.length - 1;
    course.ongoingChapterIndex = lastIdx;
    const lastChapter = course.chapters[lastIdx];
    course.ongoingLessonIndex = Math.max(0, (lastChapter?.lessons.length ?? 1) - 1);

    if (lastChapter) {
      lastChapter.status = 'COMPLETED';
      lastChapter.lessons = lastChapter.lessons.map((l) => ({ ...l, status: 'COMPLETED' }));
    }
  }
};
