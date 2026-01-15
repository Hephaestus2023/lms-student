import React from 'react';

const CourseIntroductionSkeleton = () => {
  return (
    <div className="space-y-6 p-4 h-screen bg-theme-surface animate-pulse">
      <div className="w-full h-48 bg-slate-200 rounded-md" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-3">
            <div className="h-8 w-2/3 bg-slate-200 rounded" />
            <div className="h-4 w-full bg-slate-200 rounded" />
            <div className="h-4 w-5/6 bg-slate-200 rounded" />
          </div>
          <div className="bf-theme-surface rounded-md p-4 space-y-3">
            <div className="h-6 w-1/3 bg-slate-200 rounded" />
            <div className="h-4 w-full bg-slate-200 rounded" />
            <div className="h-4 w-4/5 bg-slate-200 rounded" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="bf-theme-surface rounded-md p-4 space-y-3">
            <div className="h-10 w-full bg-slate-200 rounded" />
            <div className="flex gap-2">
              <div className="h-10 w-full bg-slate-200 rounded" />
              <div className="h-10 w-full bg-slate-200 rounded" />
            </div>
          </div>
          <div className="bf-theme-surface rounded-md p-4 space-y-2">
            <div className="h-4 w-1/2 bg-slate-200 rounded" />
            <div className="h-4 w-1/3 bg-slate-200 rounded" />
            <div className="h-4 w-1/4 bg-slate-200 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseIntroductionSkeleton;
