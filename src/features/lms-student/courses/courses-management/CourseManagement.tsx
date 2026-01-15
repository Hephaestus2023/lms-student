import React from 'react';
import CoursesGrid from './components/CourseGrid';

interface CoursesManagementProps {
  children?: React.ReactNode;
}

const CoursesManagement: React.FC<CoursesManagementProps> = ({ children }) => {
  return (
    <div className="min-h-screen overflow-y-auto">
      <div className="mx-auto px-4 py-6">{children || <CoursesGrid />}</div>
    </div>
  );
};

export default CoursesManagement;
