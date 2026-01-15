'use client';
import { useCourseTranslation } from '@/hooks/useTranslation';
import { getCourseLearningPath } from '@/services/courses/courseAiServices';
import FallBackEmpty from '@/shared/FallBackEmpty';
import FallbackError from '@/shared/FallbackError';
import PageLoading from '@/shared/PageLoading';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { TrendingUp, Target, Calendar, Sparkles, BookOpen, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import MarkdownContent from '@/shared/MarkdownContent';

const LearningPathContent = () => {
  const params = useParams();
  const courseId = params?.courseId as string;
  const { t: tCourse } = useCourseTranslation();
  const {
    data: learningPath,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['learningPath', courseId],
    queryFn: () => getCourseLearningPath(courseId),
    refetchOnWindowFocus: false,
    refetchInterval: 60000,
    retry: false,
    staleTime: 60000,
    enabled: !!courseId,
  });

  if (isLoading) return <PageLoading />;

  if (isError) {
    return (
      <FallbackError message={tCourse('learningPath.fallback.error')} onRetry={refetch} errorMessage={error.message} />
    );
  }

  if (!learningPath) {
    return <FallBackEmpty message={tCourse('learningPath.fallback.empty')} />;
  }

  return (
    <div className="px-4 py-2 mx-auto min-h-screen space-y-6">
      {/* Header Section */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-gradient shadow-lg rounded-lg">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">{tCourse('learningPath.title')}</h1>
          <p className="text-sm text-muted-foreground">{tCourse('learningPath.subtitle')}</p>
        </div>
      </div>

      <div className="flex justify-between gap-2">
        <div className="flex flex-col gap-2 w-full">
          {/* Current Performance */}
          <Card className="border-2 shadow-sm transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <CardTitle className="text-xl">{tCourse('learningPath.currentPerformance.title')}</CardTitle>
                  <CardDescription>{tCourse('learningPath.currentPerformance.description')}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
              <MarkdownContent content={learningPath.current_performance} />
            </CardContent>
          </Card>

          {/* Focus Areas */}
          <Card className="border-2 shadow-sm transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-md">
                  <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl">{tCourse('learningPath.focusAreas.title')}</CardTitle>
                  <CardDescription>{tCourse('learningPath.focusAreas.description')}</CardDescription>
                </div>
                <Badge variant="secondary" className="gap-1">
                  <BookOpen className="w-3 h-3" />
                  {tCourse('learningPath.focusAreas.badge')}
                </Badge>
              </div>
            </CardHeader>
            <Separator />
            <CardContent>
              <MarkdownContent content={learningPath.recommend_focus} />
            </CardContent>
          </Card>
          <Card className="border-2  shadow-sm transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-md">
                  <Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl">{tCourse('learningPath.schedule.title')}</CardTitle>
                  <CardDescription>{tCourse('learningPath.schedule.description')}</CardDescription>
                </div>
                <Badge variant="secondary" className="gap-1">
                  <Clock className="w-3 h-3" />
                  {tCourse('learningPath.schedule.badge')}
                </Badge>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
              <MarkdownContent content={learningPath.suggested_schedule} />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer Note */}
      <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-md border">
        <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <p className="text-sm text-muted-foreground leading-relaxed">{tCourse('learningPath.footerNote')}</p>
      </div>
    </div>
  );
};

export default LearningPathContent;
