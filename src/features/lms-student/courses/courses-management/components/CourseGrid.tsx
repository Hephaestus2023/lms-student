'use client';

import { useQuery } from '@tanstack/react-query';
import { useCourseTranslation } from '@/hooks/useTranslation';
import type { ICourse } from '@/types/Course';
import CourseCard from '../../components/CourseCard';
import { getListCourse, getRecentCourses } from '@/services/courses/courseServices';
import FallBackEmpty from '@/shared/FallBackEmpty';
import FallbackError from '@/shared/FallbackError';

const SKELETON_COUNT = 6;

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
        <div key={i} className="rounded-md p-4 animate-pulse border border-slate-100">
          <div className="h-40 bg-slate-200 rounded-md mb-3" />
          <div className="h-4 bg-slate-200 rounded w-3/4 mb-2" />
          <div className="h-3 bg-slate-200 rounded w-full mb-1" />
          <div className="h-3 bg-slate-200 rounded w-5/6" />
        </div>
      ))}
    </div>
  );
}

type SectionProps = {
  title: string;
  courses: ICourse[];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
  showIfEmpty?: boolean;
};

function CoursesSection({
  title,
  courses,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  showIfEmpty = false,
}: SectionProps) {
  const hasData = courses && courses.length > 0;

  if (!isLoading && !isError && !hasData && !showIfEmpty) {
    return null;
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>

      {isLoading && <SkeletonGrid />}

      {isError && <FallbackError message="Không tải được dữ liệu." errorMessage={errorMessage} onRetry={onRetry} />}

      {!isLoading && !isError && hasData && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" aria-live="polite">
          {courses.map((course, index) => (
            <CourseCard key={course.id ?? index} course={course} index={index} />
          ))}
        </div>
      )}

      {!isLoading && !isError && !hasData && showIfEmpty && <FallBackEmpty message="Không có khóa học nào" />}
    </section>
  );
}

const CoursesGrid = () => {
  const { t: tCourse } = useCourseTranslation();

  const {
    data: courseList = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<ICourse[], Error>({
    queryKey: ['courses'],
    queryFn: getListCourse,
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const {
    data: recentCourses = [],
    isLoading: isRecentLoading,
    isError: isRecentError,
    error: recentError,
    refetch: refetchRecent,
  } = useQuery<ICourse[], Error>({
    queryKey: ['recent-courses'],
    queryFn: getRecentCourses,
    staleTime: 60_000,
    gcTime: 5 * 60_000,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  return (
    <section className="space-y-8">
      <CoursesSection
        title={tCourse('recent_courses')}
        courses={recentCourses}
        isLoading={isRecentLoading}
        isError={isRecentError}
        errorMessage={recentError?.message}
        onRetry={refetchRecent}
        showIfEmpty={false}
      />

      <CoursesSection
        title={tCourse('my_courses') ?? 'Tất cả khóa học'}
        courses={courseList}
        isLoading={isLoading}
        isError={isError}
        errorMessage={error?.message}
        onRetry={refetch}
        showIfEmpty
      />
    </section>
  );
};

export default CoursesGrid;
