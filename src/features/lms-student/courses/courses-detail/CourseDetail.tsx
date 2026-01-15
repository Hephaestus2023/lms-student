'use client';

import { useCommonTranslation, useCourseTranslation } from '@/hooks/useTranslation';
import PageTabs from '@/shared/PageTabs';
import { ArrowLeft, Monitor, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter, useSelectedLayoutSegment } from 'next/navigation';
import type React from 'react';

const tabs = [
  { label: 'introduction', path: 'introduction', icon: Monitor },
  { label: 'learning_path', path: 'learning-path', icon: Sparkles },
  // { label: "materials", path: "materials" },
];

export default function CourseDetail({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { courseId } = useParams() as { courseId: string };
  const { t: tCourse } = useCourseTranslation();
  const { t: tCommon } = useCommonTranslation();

  const segment = useSelectedLayoutSegment();
  const activeTab = segment ?? 'introduction';

  const translatedTabs = tabs.map((tab) => ({
    label: tCourse(`tabs.${tab.label}`),
    path: tab.path,
    icon: tab.icon,
  }));

  const handleTabChange = (value: string) => {
    router.push(`/courses/${courseId}/${value}`);
  };

  return (
    <div className="bg-theme-surface h-full flex flex-col">
      <div className="flex-shrink-0 container mx-auto px-4 pt-6 border-b bg-theme-surface">
        <div className="flex gap-2 px-4  items-center">
          <Link href="/courses">
            <button className="flex items-center text-sm font-semibold gap-2 px-3 py-1.5 rounded-lg text-theme-primary  transition-colors duration-200">
              <ArrowLeft size={18} />
              <span>{tCommon('actions.back')}</span>
            </button>
          </Link>
          <PageTabs tabs={translatedTabs} activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto h-[calc(100vh-102px)]">
        <div className="container mx-auto px-4 ">{children}</div>
      </div>
    </div>
  );
}
