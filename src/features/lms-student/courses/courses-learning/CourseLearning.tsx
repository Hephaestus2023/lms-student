'use client';
import type React from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { ICourse } from '@/types/Course';
import { getFullCourseById } from '@/services/courses/courseServices';
import CourseLearningHeader from './components/CourseLearningHeader';
import CourseLearningSidebar from './components/CourseLearningSidebar';
import CourseLearningContent from './components/CourseLearningContent';
import { useEffect, useState } from 'react';
import PageLoading from '@/shared/PageLoading';
import FallbackError from '@/shared/FallbackError';
import { useCourseTranslation } from '@/hooks/useTranslation';

const CourseLearning: React.FC = () => {
  const [openSidebar, setOpenSidebar] = useState<boolean>(true);

  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const item = searchParams.get('item');
  const { t: tCourse } = useCourseTranslation();

  const courseId = params.courseId as string;

  const queryClient = useQueryClient();
  const initialCourse = queryClient.getQueryData<ICourse>(['course', courseId]);

  const {
    data: course,
    isLoading,
    error,
    isError,
    refetch,
  } = useQuery<ICourse, Error>({
    queryKey: ['course', courseId],
    queryFn: () => getFullCourseById(courseId),
    initialData: initialCourse,
    staleTime: 120_000,
    refetchOnWindowFocus: false,
  });

  const handleSelectItem = (id: string) => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set('item', id);
    
    router.replace(`/courses/${courseId}/learn?${newParams.toString()}`);
  };

  const handleToggleSidebar = () => {
    setOpenSidebar(!openSidebar);
  };

  useEffect(() => {
    if (course && item === null) {
      const overviewId = `overview-${course.chapters[0].id}`;
      handleSelectItem(overviewId);
    }
  }, [item, course]);

  if (isLoading) {
    return <PageLoading />;
  }
  if (error || isError) {
    return <FallbackError message={tCourse('fallback.access_error')} onRetry={refetch} />;
  }

  return (
    <>
      {item !== null && (
        <div className="h-full flex flex-col bg-gray-50">
          <CourseLearningHeader openSidebar={openSidebar} onToggleSidebar={handleToggleSidebar} />

          <div className="flex flex-1 min-h-0">
            {course && (
              <CourseLearningContent course={course} currentItemId={item} handleSelectItem={handleSelectItem} />
            )}
            <CourseLearningSidebar openSidebar={openSidebar} currentItemId={item} handleSelectItem={handleSelectItem} />
          </div>
        </div>
      )}
    </>
  );
};

export default CourseLearning;
