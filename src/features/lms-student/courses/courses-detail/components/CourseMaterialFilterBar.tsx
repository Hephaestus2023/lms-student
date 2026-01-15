'use client';

import React from 'react';
import { Search, X, ListTree, Folder } from 'lucide-react';
import FancySelect from '@/shared/FancySelect';
import type { ITopic } from '@/types/Course';

export type DateRange = 'all' | 'today' | 'yesterday';
export type TopicFilter = 'all' | string;

type CourseMaterialFilterProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;

  topics?: ITopic[];
  topicFilter: TopicFilter;
  onTopicChange: (value: TopicFilter) => void;

  dateRange?: DateRange;
  onDateRangeChange?: (value: DateRange) => void;

  onClear?: () => void;

  className?: string;
};

export default function CourseMaterialFilterBar({
  searchQuery,
  onSearchChange,
  topics = [],
  topicFilter,
  onTopicChange,
  onClear,
  className,
}: CourseMaterialFilterProps) {
  const isDirty = !!searchQuery || topicFilter !== 'all';

  return (
    <div
      className={
        'flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white/60 p-3 shadow-sm ' +
        (className ?? '')
      }
    >
      {/* Search */}
      <div className="relative flex min-w-[220px] flex-1 items-center">
        <Search size={16} className="pointer-events-none absolute left-3 text-gray-400" />
        <input
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Tìm kiếm tiêu đề, mô tả…"
          className="w-full rounded-lg border border-gray-300 bg-white pl-9 pr-9 py-2 text-sm outline-none focus:border-blue-500"
        />
        {searchQuery && (
          <button
            aria-label="Xoá tìm kiếm"
            onClick={() => onSearchChange('')}
            className="absolute right-2 rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Selects */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Topic */}
        {topics.length > 0 && (
          <FancySelect
            ariaLabel="Lọc theo chủ đề"
            value={topicFilter}
            onChange={(value) => onTopicChange(value as TopicFilter)}
            widthClass="w-60"
            options={[
              {
                value: 'all',
                label: 'Tất cả chủ đề',
                icon: <ListTree size={16} className="text-gray-400" />,
              },
              ...topics.map((t) => ({
                value: t.topicId,
                label: t.title,
                icon: <Folder size={16} className="text-blue-600" />,
              })),
            ]}
          />
        )}

        {/* Clear filters */}
        {onClear && isDirty && (
          <button
            onClick={onClear}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            Xoá lọc
          </button>
        )}
      </div>
    </div>
  );
}
