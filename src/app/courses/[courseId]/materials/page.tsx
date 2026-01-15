'use client';
import CourseMaterials from '@/features/lms-student/courses/courses-detail/components/CourseMaterials';
import { useParams } from 'next/navigation';
import React from 'react';

const CourseMaterialPage = () => {
  const { courseId } = useParams() as { courseId: string };
  return (
    <div>
      <CourseMaterials courseId={courseId} />
    </div>
  );
};

export default CourseMaterialPage;
