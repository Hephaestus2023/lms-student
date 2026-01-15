'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { enrollCourse } from '@/services/courses/courseUpdateService';
import { EnrollmentStatus } from '@/types/Course';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { useCommonTranslation, useCourseTranslation } from '@/hooks/useTranslation';
import { ArrowRightFromLine } from 'lucide-react';

interface ButtonIntroductionActionProps {
  courseId: string;
  isStudied?: EnrollmentStatus;
  learnPath?: (courseId: string) => string;
  className?: string;
  onEnrolled?: () => void;
}

const QUERY_KEY = {
  courseOverview: ['courseOverview', (courseId: string) => courseId],
};

export default function ButtonIntroductionAction({
  courseId,
  isStudied = 'NONE',
  learnPath = (id) => `/courses/${id}/learn`,
  className = '',
  onEnrolled,
}: ButtonIntroductionActionProps) {
  const [enrollStatus, setEnrollStatus] = useState(isStudied);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { t: tCourse } = useCourseTranslation();
  const { t: tCommon } = useCommonTranslation();

  const handleEnroll = async () => {
    try {
      const res = await enrollCourse(courseId);
      onEnrolled?.();
      queryClient.invalidateQueries({ queryKey: QUERY_KEY.courseOverview });
      setEnrollStatus('PENDING');
      toast.success(tCommon('toast.request.success'));
      return res;
    } catch (err) {
      console.error('Error enrolling:', err);
      toast.error(tCommon('toast.request.error'));
    }
  };

  const handleClick = () => {
    if (enrollStatus === 'ACTIVE' || enrollStatus === 'COMPLETED') {
      router.push(learnPath(courseId));
    } else if (enrollStatus === 'NONE') {
      handleEnroll();
      queryClient.invalidateQueries({ queryKey: QUERY_KEY.courseOverview });
    }
  };

  const buttonText = {
    ACTIVE: tCourse('enroll.status_label.active'),
    COMPLETED: tCourse('enroll.status_label.complete'),
    PENDING: tCourse('enroll.status_label.pending'),
    DROPPED: tCourse('enroll.status_label.dropped'),
    NONE: tCourse('enroll.status_label.none'),
    REJECTED: tCourse('enroll.status_label.rejected'),
  }[enrollStatus];

  const isDisabled =
    enrollStatus === 'PENDING' || enrollStatus === 'DROPPED' || enrollStatus === 'REJECTED' || !courseId;

  return (
    <div className={`flex flex-col justify-center w-full items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        disabled={isDisabled}
        className={`px-4 py-2 w-full flex justify-center items-center gap-2 rounded-lg font-semibold transition 
        ${
          isDisabled ? 'bg-gray-400 cursor-not-allowed text-gray-100' : 'bg-theme-secondary text-white hover:opacity-90'
        }`}
      >
        {buttonText}
        {(enrollStatus === 'ACTIVE' || enrollStatus === 'COMPLETED') && (
          <ArrowRightFromLine className="h-6 w-6 text-gray-400 opacity-0 translate-x-[-8px] transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-x-0" />
        )}
      </button>
    </div>
  );
}
