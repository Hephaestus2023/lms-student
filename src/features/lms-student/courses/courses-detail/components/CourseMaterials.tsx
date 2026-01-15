'use client';

import React, { useEffect, useMemo, useState } from 'react';

import type { IMaterial, ITopic } from '@/types/Course';

import CourseMaterialItem from './CourseMaterialItem';
import PageLoading from '@/shared/PageLoading';
import CourseMaterialFilterBar from './CourseMaterialFilterBar';
import { mockupMaterials } from '@/data/mockupMaterials';

type TopicFilter = 'all' | string;

async function fakeFetch(courseId: string): Promise<IMaterial[]> {
  console.log('Fetching materials for course', courseId);

  await new Promise((r) => setTimeout(r, 200));
  return mockupMaterials as IMaterial[];
}

export default function CourseMaterials({ courseId }: { courseId: string }) {
  const [materials, setMaterials] = useState<IMaterial[] | null>(null);

  /* ------------------------------ Filters ------------------------------- */
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');

  const [topics] = useState<ITopic[]>([{ topicId: 'topic_1', title: 'Topic 1', courseId: '1' }]);

  const matchesSearch = (m: IMaterial, q: string) =>
    q ? (m.title + ' ' + (m.description || '')).toLowerCase().includes(q.toLowerCase()) : true;

  const matchesTopic = (m: IMaterial, f: TopicFilter) => (f === 'all' ? true : m.topicId === f);

  const filteredMaterials = useMemo(() => {
    if (!materials) return [];
    return materials.filter((m) => matchesSearch(m, searchQuery) && matchesTopic(m, topicFilter));
  }, [materials, searchQuery, topicFilter]);

  const clearFilters = () => {
    setSearchQuery('');
    setTopicFilter('all');
  };

  useEffect(() => {
    let alive = true;
    fakeFetch(courseId).then((data) => alive && setMaterials(data));
    return () => {
      alive = false;
    };
  }, [courseId]);

  if (!materials) {
    return (
      <div className="rounded-xl border border-gray-200 p-6">
        <PageLoading />
      </div>
    );
  }

  return (
    <div className="rounded-xl">
      {/* Header: Create + Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 p-4">
        {/* Filter bar (không còn type) */}
        <CourseMaterialFilterBar
          className="mt-0"
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          topics={topics}
          topicFilter={topicFilter}
          onTopicChange={(v) => setTopicFilter(v)}
          onClear={clearFilters}
        />
      </div>

      {/* List */}
      {filteredMaterials.length === 0 ? (
        <div className="p-6 text-sm text-gray-500">Không có tài liệu phù hợp bộ lọc.</div>
      ) : (
        <ul className="flex flex-col gap-3 p-4">
          {filteredMaterials.map((m) => (
            <CourseMaterialItem key={m.materialId} material={m} />
          ))}
        </ul>
      )}
    </div>
  );
}
