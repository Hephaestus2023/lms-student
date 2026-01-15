import React, { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

type Column<T, K extends keyof T = keyof T> = {
  key: keyof T;
  title: string;
  sortable?: boolean;
  render?: (value: T[K], row: T) => React.ReactNode;
};

type TableProps<T> = {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  pageSize?: number;
  total?: number;
  onPageChange?: (page: number) => void;
  onSortChange?: (key: keyof T, direction: 'asc' | 'desc') => void;
};

export function Table<T extends object>({
  data,
  columns,
  loading = false,
  pageSize = 10,
  total,
  onPageChange,
  onSortChange,
}: TableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const { t } = useTranslation();

  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      const nextDirection = sortDirection === 'asc' ? 'desc' : 'asc';
      setSortDirection(nextDirection);
      onSortChange?.(key, nextDirection);
    } else {
      setSortKey(key);
      setSortDirection('asc');
      onSortChange?.(key, 'asc');
    }
  };

  const totalPages = total ? Math.ceil(total / pageSize) : 1;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    onPageChange?.(page);
  };

  return (
    <div className="w-full rounded-lg">
      <table className="w-full border rounded-lg border-gray-200">
        <thead>
          <tr className="bg-gray-50 rounded-lg">
            {columns.map((col) => (
              <th
                key={String(col.key)}
                className="text-left px-4 py-2 cursor-pointer select-none"
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <div className="flex items-center gap-1">
                  {t(col.title)}
                  {col.sortable && (
                    <>
                      {sortKey === col.key ? (
                        sortDirection === 'asc' ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )
                      ) : (
                        <ChevronDown className="w-4 h-4 opacity-20" />
                      )}
                    </>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-theme-surface">
          {loading
            ? Array.from({ length: pageSize }).map((_, idx) => (
                <tr key={idx} className="animate-pulse">
                  {columns.map((col) => (
                    <td key={String(col.key)} className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </td>
                  ))}
                </tr>
              ))
            : data.map((row, idx) => (
                <tr key={idx} className="border-t border-gray-100 hover:bg-gray-50">
                  {columns.map((col) => (
                    <td key={String(col.key)} className="px-4 py-2">
                      {col.render ? col.render(row[col.key], row) : String(row[col.key])}
                    </td>
                  ))}
                </tr>
              ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-4">
        <div className="space-x-1">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              className={`px-3 py-1 border rounded ${
                idx + 1 === currentPage ? 'bg-blue-500 text-white' : 'hover:bg-blue-100'
              }`}
              onClick={() => handlePageChange(idx + 1)}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
