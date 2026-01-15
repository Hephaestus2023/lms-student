import { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

interface IPageTab {
  label: string;
  path: string;
  icon?: LucideIcon;
}

interface PageTabsProps {
  tabs: IPageTab[];
  activeTab?: string;
  onTabChange?: (tabPath: string) => void;
}

const PageTabs: React.FC<PageTabsProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div id="course-tabs" className="flex  items-center border-gray-200 overflow-x-auto">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.path;
        const Icon = tab.icon;

        const baseClasses =
          'flex items-center gap-2 px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-colors';
        const activeClasses = isActive
          ? 'border-blue-400 text-theme-text-active'
          : 'border-transparent text-gray-600 hover:border-b-blue-300';

        const content = (
          <>
            {Icon && (
              <Icon
                size={16}
                className={`transition-colors ${
                  isActive ? 'text-theme-text-active' : 'text-gray-500 hover:border-b-blue-400'
                }`}
              />
            )}
            <span>{tab.label}</span>
          </>
        );

        if (onTabChange) {
          return (
            <button
              key={tab.path}
              onClick={() => onTabChange(tab.path)}
              className={`${baseClasses} ${activeClasses} group `}
            >
              {content}
            </button>
          );
        }

        return (
          <Link key={tab.path} href={tab.path} className={`${baseClasses} ${activeClasses} group `}>
            {content}
          </Link>
        );
      })}
    </div>
  );
};

export default PageTabs;
