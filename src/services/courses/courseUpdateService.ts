import getAxiosClient from '@/config/axios/axiosInstance';
import { API_SERVICES } from '@/config/config';
import { ICourse, IUserChapter, IUserCourseState, IUserLesson, LessonStatus } from '@/types/Course';

export const enrollCourse = async (course_id: string) => {
  const axiosClient = getAxiosClient();
  try {
    const res = await axiosClient.post(`${API_SERVICES}/attend/enroll?course_id=${course_id}`);
    return res.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const getLocalCourseProgress = (courseId: string): IUserCourseState | null => {
  if (typeof window === 'undefined') return null;
  const localCourseProgress = localStorage.getItem(`courseProgress-${courseId}`);
  return localCourseProgress ? JSON.parse(localCourseProgress) : null;
};

export const setLocalCourseProgress = async (courseId: string, progress: IUserCourseState | null) => {
  if (typeof window === 'undefined') return null;
  localStorage.setItem(`courseProgress-${courseId}`, JSON.stringify(progress));
};

export const getEnrollmentStatus = async (courseId: string) => {
  const axiosClient = getAxiosClient();
  try {
    const res = await axiosClient.get(`${API_SERVICES}/attend/enrollment/${courseId}`);
    return res.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const getUserCourseProgress = async (courseId: string) => {
  const axiosClient = getAxiosClient();
  try {
    const res = await axiosClient.get(`${API_SERVICES}/attend/progress/${courseId}`);
    return res.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const updateUserCourseProgress = async (lessonId: string | null) => {
  const axiosClient = getAxiosClient();
  try {
    const res = await axiosClient.put(`${API_SERVICES}/attend/progress/${lessonId}`);
    return res.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const buildInitialCourseState = (rawCourse: ICourse): IUserCourseState => {
  const sortByOrder = <T extends { order?: number }>(a: T, b: T) =>
    (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER);

  const chaptersSorted = [...rawCourse.chapters].sort(sortByOrder);

  const chapters: IUserChapter[] = chaptersSorted.slice(0, 1).map((chapter) => {
    const lessonsSorted = [...chapter.lessons].sort(sortByOrder);
    const lessons: IUserLesson[] = lessonsSorted.slice(0, 1).map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      type: lesson.type,
      status: 'NOT_STARTED' as LessonStatus,
    }));
    console.log('lesson', lessons);

    return {
      id: chapter.id,
      title: chapter.title,
      order: chapter.order,
      overview: chapter.overview ?? '',
      lessons,
    };
  });

  const now = new Date().toISOString();
  if (chapters.length > 0 && chapters[0].lessons.length > 0) {
    chapters[0].lessons[0].status = 'IN_PROGRESS' as LessonStatus;
    chapters[0].lessons[0].last_accessed = now;
  }

  return {
    id: rawCourse.id,
    chapters,
  };
};

export const unlockLocalNextLesson = (
  course: ICourse,
  chapterId: string,
  lessonId: string
): IUserCourseState | null => {
  const chapter = course.chapters.find((chap) => chap.id === chapterId);
  if (!chapter) return null;

  const targetLesson = chapter.lessons.find((lesson) => lesson.id === lessonId);
  if (!targetLesson) return null;

  const userChapter: IUserChapter = {
    id: chapter.id,
    title: chapter.title,
    order: chapter.order,
    overview: chapter.overview ?? '',
    lessons: [
      {
        id: targetLesson.id,
        title: targetLesson.title,
        type: targetLesson.type,
        status: 'IN_PROGRESS' as LessonStatus,
        last_accessed: new Date().toISOString(),
      },
    ],
  };

  return {
    id: course.id,
    chapters: [userChapter],
  };
};

export const CompleteLocalCourse = (course: ICourse, chapterId: string, lessonId: string): IUserCourseState | null => {
  const chapter = course.chapters.find((chap) => chap.id === chapterId);
  if (!chapter) return null;

  const targetLesson = chapter.lessons.find((lesson) => lesson.id === lessonId);
  if (!targetLesson) return null;

  const userChapter: IUserChapter = {
    id: chapter.id,
    title: chapter.title,
    order: chapter.order,
    overview: chapter.overview ?? '',
    lessons: [
      {
        id: targetLesson.id,
        title: targetLesson.title,
        type: targetLesson.type,
        status: 'COMPLETED' as LessonStatus,
        last_accessed: new Date().toISOString(),
      },
    ],
  };

  return {
    id: course.id,
    chapters: [userChapter],
  };
};
