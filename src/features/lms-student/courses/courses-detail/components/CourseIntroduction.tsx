'use client';
import React from 'react';
import { ICourse } from '@/types/Course';
import { useParams } from 'next/navigation';
import { LibraryBig, List, PencilRuler, Target, Users } from 'lucide-react';
import { getCourseOverviewById } from '@/services/courses/courseServices';
import { useQuery } from '@tanstack/react-query';

import CourseIntroductionSkeleton from './CourseIntroductionSkeleton';
import CourseBanner from './CourseBanner';
import CardListInfo from '@/components/card/CardListInfo';
import { formatDate } from '@/utils/format/dateUtils';
import CardInformation from '@/components/card/CardInformation';
import ButtonIntroductionAction from './ButtonIntroductionAction';
import { useAuth } from '@/contexts/AuthContext';
import FallbackError from '@/shared/FallbackError';
import { useCourseTranslation } from '@/hooks/useTranslation';
import { useCourseTracking } from '@/hooks/tracking/useCourseTracking';
import { placeholderImg, safeParseImages } from '@/utils/course/imageUtils';

const CourseIntroduction: React.FC = () => {
  const params = useParams();
  const courseId = params?.courseId as string;
  const { t: tCourse } = useCourseTranslation();
  const { userGoogleInfo } = useAuth();

  useCourseTracking(courseId);

  const isGuest = userGoogleInfo?.isAnonymous;

  const {
    data: courseOverview,
    isLoading: isOverviewLoading,
    isError: isOverviewError,
    refetch: refetchOverview,
    error,
  } = useQuery<ICourse, Error>({
    queryKey: ['courseOverview', courseId],
    queryFn: () => getCourseOverviewById(courseId),
    enabled: !!courseId,
    staleTime: 120_000,
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isOverviewLoading) return <CourseIntroductionSkeleton />;

  if (isOverviewError || !courseOverview) {
    return (
      <FallbackError
        message={tCourse('fallback.access_error')}
        onRetry={refetchOverview}
        errorMessage={error?.message}
      />
    );
  }

  const toolsItems = (
    courseOverview.tools_and_skills?.length
      ? courseOverview.tools_and_skills
      : [tCourse('courses_generate.not_updated')]
  ).map((tool, index) => ({ id: index, label: tool }));

  const forWhomItems = (
    courseOverview.for_whom?.length ? courseOverview.for_whom : [tCourse('courses_generate.not_updated')]
  ).map((item, index) => ({ id: index, label: item }));

  const chapterItems =
    courseOverview.chapters?.map((chapter) => ({
      id: chapter.id ?? chapter.order,
      label: chapter.title,
    })) ?? [];

  const imageSrc = safeParseImages(courseOverview.image)[0] || placeholderImg;

  return (
    <div className=" mx-auto min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
        <div className="lg:col-span-2 space-y-6">
          <CourseBanner courseId={courseOverview.id} src={imageSrc} alt="Banner" />
          <CardInformation
            title={courseOverview.title}
            description={courseOverview.description}
            titleSize="xl"
            titleWeight="extrabold"
            padding="lg"
          />
          <CardInformation
            title={tCourse('course_info.objectives')}
            description={courseOverview.objective}
            startIcon={<Target />}
            borderVariant="outline"
            titleSize="md"
            padding="lg"
          ></CardInformation>

          {chapterItems.length > 0 && (
            <CardListInfo
              title={tCourse('course_info.content_summary')}
              icon={<List />}
              variant="summary"
              numbered
              items={chapterItems}
              defaultExpandedIds={[chapterItems[0]?.id]}
            />
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <CardInformation>
            <div className="flex gap-3 w-full ">
              <ButtonIntroductionAction isStudied={courseOverview?.is_studied} courseId={courseId} />
            </div>
          </CardInformation>

          <CardInformation
            startIcon={<LibraryBig />}
            title={tCourse('course_info.course_information')}
            borderVariant="outline"
            titleSize="sm"
            padding="md"
          >
            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-3 p-2 rounded bg-theme-hover">
                <span className="text-theme-muted">{tCourse('course_info.created_date')}</span>
                <span className="text-theme-muted">{formatDate(courseOverview.created_at)}</span>
              </div>
              <div className="flex justify-between gap-3 p-2 rounded">
                <span className="text-theme-muted">{tCourse('course_info.updated_date')}</span>
                <span className="text-theme-muted">{formatDate(courseOverview.updated_at)}</span>
              </div>
              <div className="flex justify-between gap-3 p-2 rounded bg-theme-hover">
                <span className="text-theme-muted">{tCourse('course_info.author')}</span>
                <span className="truncate max-w-[150px] text-right text-theme-secondary">
                  {courseOverview.full_name || '--'}
                </span>
              </div>
            </div>
          </CardInformation>

          <CardListInfo
            title={tCourse('course_info.tools_skills')}
            icon={<PencilRuler />}
            variant="chips"
            items={toolsItems}
          />

          <CardListInfo
            title={tCourse('course_info.target_audience')}
            icon={<Users />}
            variant="chips"
            numbered={false}
            items={forWhomItems}
          />
        </div>
      </div>
    </div>
  );
};

export default CourseIntroduction;
