'use client';
import type React from 'react';
import { useState, useCallback, useEffect } from 'react';
import type { IContentAssignment, ISubmission } from '@/types/Course';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Target, FileText, CircleAlert } from 'lucide-react';
import { getAssignmentSubmission, submitAssignment } from '@/services/courses/courseTaskService';
import { useParams } from 'next/navigation';
import MarkdownContent from '@/shared/MarkdownContent';
import { useQuery } from '@tanstack/react-query';
import AssignmentSubmitForm from './AssignmentSubmitForm';
import { toast } from 'react-toastify';
import { useCommonTranslation, useCourseTranslation } from '@/hooks/useTranslation';
import LessonLocker from './LessonLocker';

import CountdownTimer, { clearTimer } from '@/shared/CountdownTimer';
import { TIMER_KEY } from '@/services/courses/handleQuiz';
import PageLoading from '@/shared/PageLoading';
import Submission from './Submission';

type LessonContentAssignmentProps = {
  content: IContentAssignment;
  assignmentId?: string;
  setIsCompleteLesson: React.Dispatch<React.SetStateAction<boolean>>;
};

const ASSIGN_STATUS_KEY = (id: string) => `TEST_STATUS_${id}`;

const LessonContentAssignment: React.FC<LessonContentAssignmentProps> = ({
  content,
  assignmentId,
  setIsCompleteLesson,
}) => {
  const [text, setText] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [isPending, setIsPending] = useState(false);

  const [isUnlockAssignment, setIsUnlockAssignment] = useState(false);
  const [isProgress, setIsProgress] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [timeTaken, setTimeTaken] = useState(0);

  const params = useParams();
  const { t: tCourse } = useCourseTranslation();
  const { t: tCommon } = useCommonTranslation();

  const courseId = params?.courseId as string;

  const {
    data: prevSubmission = null,
    isLoading,
    refetch,
  } = useQuery<ISubmission | null>({
    queryKey: ['assignmentSubmission', assignmentId],
    queryFn: () => getAssignmentSubmission(assignmentId as string),
    enabled: !!assignmentId,
    staleTime: 60_000,
  });

  const handleFilesDropped = useCallback((selected: File[]) => {
    setFiles((prev) => {
      const map = new Map(prev.map((file) => [file.name + file.size, file]));
      selected.forEach((file) => map.set(file.name + file.size, file));
      return Array.from(map.values()).slice(0, 10);
    });
  }, []);

  const handleStartAssignment = () => {
    if (!assignmentId) return;
    setIsUnlockAssignment(true);
    setIsProgress(true);
    window.localStorage.setItem(ASSIGN_STATUS_KEY(assignmentId), 'in_progress');
  };

  const onSubmit = async () => {
    if (!courseId || !assignmentId) return;
    try {
      setIsPending(true);
      await submitAssignment(assignmentId, text, files, timeTaken * 1000);
      setText('');
      setFiles([]);
      setIsCompleteLesson(true);
      toast.success(tCommon('toast.send.success'));
      clearTimer(assignmentId);
      try {
        localStorage.removeItem(ASSIGN_STATUS_KEY(assignmentId));
      } catch {}
      setIsProgress(false);
    } catch (error) {
      toast.error(tCommon('toast.send.error'));
    } finally {
      setIsPending(false);
      refetch();
    }
  };
  const handleAutoFinish = async () => {
    if (!assignmentId) return;
    try {
      setIsPending(true);
      await submitAssignment(assignmentId, text, files, timeTaken * 1000);
      setIsCompleteLesson(true);
    } catch (e) {
      toast.error(tCommon('toast.send.error'));
    } finally {
      setIsPending(false);
      setIsProgress(false);
      clearTimer(assignmentId);
      localStorage.removeItem(ASSIGN_STATUS_KEY(assignmentId));

      refetch();
    }
  };

  useEffect(() => {
    if (!assignmentId) return;
    setIsUnlockAssignment(false);
    setIsProgress(true);
    if (prevSubmission) {
      setIsUnlockAssignment(true);
      setIsProgress(false);
      clearTimer(assignmentId);
      try {
        localStorage.removeItem(ASSIGN_STATUS_KEY(assignmentId));
      } catch {}
      return;
    }

    try {
      const hasTimer = !!window.localStorage.getItem(TIMER_KEY(assignmentId));
      const isDoing = window.localStorage.getItem(ASSIGN_STATUS_KEY(assignmentId)) === 'in_progress';
      if (hasTimer || isDoing) {
        setIsUnlockAssignment(true);
      }
    } catch {}
  }, [assignmentId, prevSubmission]);

  useEffect(() => {
    if (!assignmentId) return;
    refetch();
    const onBeforeUnload = () => {
      if (isProgress) {
        try {
          window.localStorage.setItem(ASSIGN_STATUS_KEY(assignmentId), 'in_progress');
        } catch {}
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [assignmentId, isProgress]);

  useEffect(() => {
    return () => {
      setIsCompleteLesson(false);
    };
  }, [setIsCompleteLesson]);

  if (isLoading) {
    return <PageLoading />;
  }

  if (!isUnlockAssignment) {
    return <LessonLocker content={content} handleStart={handleStartAssignment} />;
  }

  const timeLimitSeconds = Math.max(0, (content.deadline_hours ?? 0) * 3600);

  return (
    <div className="space-y-2">
      {isProgress && !prevSubmission && timeLimitSeconds > 0 && assignmentId && (
        <Card className=" w-full flex justify-end">
          <CardContent className="pt-6">
            <CountdownTimer
              timeLimit={timeLimitSeconds}
              id={assignmentId}
              onFinish={handleAutoFinish}
              onTick={(seconds) => setTimeTaken(seconds)}
              initIfMissing={isUnlockAssignment}
            />
          </CardContent>
        </Card>
      )}

      <Card className="border-orange-200">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-3">
            <FileText className="w-6 h-6 text-orange-600" />
            {tCourse('chat.tasks')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {content.tasks.map((task, index) => (
            <div key={index} className="text-gray-700 flex w-full gap-2 py-2">
              <p className="font-bold shrink-0">{tCourse('chat.question', { number: index + 1 })} :</p>
              <MarkdownContent content={task} />
            </div>
          ))}
        </CardContent>
      </Card>

      {!!content.objectives?.length && (
        <Card className="border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-3">
              <Target className="w-5 h-5 text-blue-600" />
              {tCourse('chat.objectives')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {content.objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="text-gray-600 text-sm">
                    <MarkdownContent content={objective} />
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {!!content.deliverables?.length && (
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-3">
              <CircleAlert className="w-5 h-5 text-blue-600" />
              {tCourse('chat.deliverables')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {content.deliverables.map((deliverable, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="text-gray-600 text-sm">
                    <MarkdownContent content={deliverable} />
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {prevSubmission && <Submission prevSubmission={prevSubmission} />}

      {!prevSubmission && (
        <AssignmentSubmitForm
          text={text}
          files={files}
          setText={setText}
          setFiles={setFiles}
          handleFilesDropped={handleFilesDropped}
          onSubmit={onSubmit}
          isPending={isPending}
        />
      )}
    </div>
  );
};

export default LessonContentAssignment;
