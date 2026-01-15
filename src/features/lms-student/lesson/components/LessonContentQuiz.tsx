'use client';
import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { IContentQuiz } from '@/types/Course';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle } from 'lucide-react';
import { getQuizSubmissions, submitQuizAnswers } from '@/services/courses/courseTaskService';
import { useQuery } from '@tanstack/react-query';
import CountdownTimer, { clearTimer } from '@/shared/CountdownTimer';
import { getQuizAnswers, saveQuizAnswers, TIMER_KEY, clearQuizAnswers } from '@/services/courses/handleQuiz';
import { useCourseTranslation } from '@/hooks/useTranslation';
import LessonLocker from './LessonLocker';
import PageLoading from '@/shared/PageLoading';

interface LessonContentQuizProps {
  content: IContentQuiz;
  setIsCompleteLesson: React.Dispatch<React.SetStateAction<boolean>>;
  quizId: string;
}

const QUIZ_STATUS_KEY = (id: string) => `TEST_STATUS_${id}`;

const LessonContentQuiz: React.FC<LessonContentQuizProps> = ({ content, setIsCompleteLesson, quizId }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [correctAnswers, setCorrectAnswers] = useState<number[] | null>(null);
  const [isUnlockQuiz, setIsUnlockQuiz] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProgress, setIsProgress] = useState(false);
  const [timeTaken, setTimeTaken] = useState<number>(0);
  const latestAnswersRef = useRef<Record<number, number>>({});

  const { t: tCourse } = useCourseTranslation();

  const { data: prevSubmission, isLoading } = useQuery({
    queryKey: ['quizSubmission', quizId],
    queryFn: () => getQuizSubmissions(quizId),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const allAnswered = useMemo(
    () => Object.keys(selectedAnswers).length === content.questions.length,
    [selectedAnswers, content.questions.length]
  );

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    if (correctAnswers) return;
    setSelectedAnswers((prev) => {
      const next = { ...prev, [questionIndex]: answerIndex };
      void saveQuizAnswers(quizId, next);
      return next;
    });
  };

  const finalizeSuccessState = (serverCorrectAnswers: number[]) => {
    setCorrectAnswers(serverCorrectAnswers);
    setIsProgress(false);
    setIsCompleteLesson(true);
    clearTimer(quizId);
    clearQuizAnswers(quizId);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(QUIZ_STATUS_KEY(quizId));
    }
  };

  const handleSubmit = async () => {
    if (!allAnswered || correctAnswers) return;
    try {
      setIsSubmitting(true);
      const answersPayload = content.questions.map((_, i) => selectedAnswers[i]);
      const serverCorrectAnswers = await submitQuizAnswers(quizId, answersPayload, timeTaken);
      finalizeSuccessState(serverCorrectAnswers);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartQuiz = () => {
    setIsUnlockQuiz(true);
    setIsProgress(true);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(QUIZ_STATUS_KEY(quizId), 'in_progress');
    }
  };

  const handleFinish = async () => {
    try {
      setIsSubmitting(true);
      const answersPayload = content.questions.map((_, i) =>
        Number.isInteger(selectedAnswers[i]) ? selectedAnswers[i] : -1
      );
      if (!correctAnswers) {
        const serverCorrectAnswers = await submitQuizAnswers(quizId, answersPayload, timeTaken);
        finalizeSuccessState(serverCorrectAnswers);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
      setIsProgress(false);
    }
  };

  const score = useMemo(() => {
    if (!correctAnswers) return null;
    let correct = 0;
    correctAnswers.forEach((ans, i) => {
      if (selectedAnswers[i] === ans) correct++;
    });
    return { correct, total: content.questions.length };
  }, [correctAnswers, quizId, selectedAnswers, content.questions.length]);

  const handleHydrateFromLocal = async () => {
    if (typeof window === 'undefined') return;
    const hasTimer = !!window.localStorage.getItem(TIMER_KEY(quizId));
    setIsUnlockQuiz(hasTimer);

    if (!correctAnswers && !prevSubmission) {
      const saved = await getQuizAnswers(quizId);
      if (saved) setSelectedAnswers(saved);
    }
  };

  useEffect(() => {
    latestAnswersRef.current = selectedAnswers;
  }, [selectedAnswers]);

  useEffect(() => {
    void handleHydrateFromLocal();
    const onBeforeUnload = () => {
      if (!correctAnswers && isProgress) {
        void saveQuizAnswers(quizId, latestAnswersRef.current);
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, [quizId, correctAnswers, isProgress]);

  useEffect(() => {
    if (!prevSubmission) return;
    setSelectedAnswers(prevSubmission.student_answers);
    setCorrectAnswers(prevSubmission.correct_answers);
    setIsUnlockQuiz(true);
    setIsCompleteLesson(true);
    setIsProgress(false);
    clearTimer(quizId);
    clearQuizAnswers(quizId);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(QUIZ_STATUS_KEY(quizId));
    }
  }, [prevSubmission, quizId, setIsCompleteLesson]);

  useEffect(() => {
    if (!prevSubmission) {
      setSelectedAnswers({});
      setCorrectAnswers(null);
      setIsUnlockQuiz(false);
      setIsProgress(false);
      setTimeTaken(0);
    }
  }, [quizId, prevSubmission]);

  useEffect(() => {
    return () => {
      setIsCompleteLesson(false);
    };
  }, [setIsCompleteLesson]);

  if (isLoading) {
    return <PageLoading />;
  }

  if (!isUnlockQuiz && !correctAnswers) {
    return <LessonLocker content={content} handleStart={handleStartQuiz} />;
  }

  return (
    <div className="space-y-6">
      {correctAnswers && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">{tCourse('chat.quiz_result')}</h3>
              <p className="text-theme-text-active">
                {tCourse('chat.correct_answers', {
                  correct: score?.correct,
                  total: score?.total,
                })}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {isProgress && isUnlockQuiz && !correctAnswers && (
        <Card className="w-full flex justify-end">
          <CardContent className="pt-6">
            <CountdownTimer
              timeLimit={content.time_limit}
              id={quizId}
              onFinish={handleFinish}
              onTick={(seconds) => setTimeTaken(seconds)}
              initIfMissing={isUnlockQuiz}
            />
          </CardContent>
        </Card>
      )}

      {content.questions.map((quiz, quizIndex) => {
        const selected = selectedAnswers[quizIndex];
        const correct = correctAnswers?.[quizIndex];

        return (
          <Card key={quizIndex} className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-semibold">
                  {quizIndex + 1}
                </span>
                {quiz.question}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quiz.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const isCorrect = !!correctAnswers && optionIndex === correct;
                  const showWrong = !!correctAnswers && isSelected && optionIndex !== correct;

                  return (
                    <button
                      key={optionIndex}
                      onClick={() => handleAnswerSelect(quizIndex, optionIndex)}
                      disabled={!!correctAnswers}
                      className={`w-full p-3 text-left rounded-lg border transition-colors flex items-center gap-3 ${
                        isCorrect
                          ? 'border-green-500 bg-green-50 text-green-900'
                          : showWrong
                            ? 'border-red-500 bg-red-50 text-red-900'
                            : isSelected
                              ? 'border-blue-600 bg-blue-50 text-blue-600'
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <span className="flex-1">{option}</span>
                      {correctAnswers && (
                        <>
                          {isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                          {showWrong && <XCircle className="w-5 h-5 text-red-600" />}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        );
      })}

      {!correctAnswers && (
        <div className="flex justify-center pb-4">
          <Button onClick={handleSubmit} disabled={!allAnswered || isSubmitting} className="px-8">
            {isSubmitting ? tCourse('chat.submitting') : tCourse('chat.submit_quiz')}
          </Button>
        </div>
      )}
    </div>
  );
};

export default LessonContentQuiz;
