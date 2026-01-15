'use client';
import type React from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, PanelRightClose, PanelRightOpen } from 'lucide-react';

interface ICourseLearningHeaderProps {
  openSidebar: boolean;
  onToggleSidebar: () => void;
}

const CourseLearningHeader: React.FC<ICourseLearningHeaderProps> = ({ openSidebar, onToggleSidebar }) => {
  return (
    <header className="flex-shrink-0 sticky top-0 bg-white border-b border-gray-200 px-4 py-1 shadow-sm z-30">
      <div className="flex items-center justify-end gap-3">
        

        <div className="flex items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            className="hidden md:inline-flex hover:bg-gray-100"
          >
            {openSidebar ? <PanelRightClose className="w-5 h-5" /> : <PanelRightOpen className="w-5 h-5" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            className="md:hidden hover:bg-gray-100"
            title={openSidebar ? 'Đóng mục lục' : 'Mở mục lục'}
            aria-label={openSidebar ? 'Đóng mục lục' : 'Mở mục lục'}
          >
            {openSidebar ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>
    </header>
  );
};

export default CourseLearningHeader;
