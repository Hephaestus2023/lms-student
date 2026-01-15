'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, ChevronDown, ChevronUp, BookOpen, FileText } from 'lucide-react';
import type { IMaterial } from '@/types/Course';
import Link from 'next/link';
import MarkdownContent from '@/shared/MarkdownContent';

function formatPostedAt(iso: string) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  const hh = d.getHours().toString().padStart(2, '0');
  const mm = d.getMinutes().toString().padStart(2, '0');
  return `Đã đăng vào ${hh}:${mm} ngày ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

export default function CourseMaterialItem({ material }: { material: IMaterial }) {
  const [open, setOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const allFiles = material.files || [];
  const allEmbeds = material.embeds || [];

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      const t = e.target as Node;
      if (
        isMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(t) &&
        menuBtnRef.current &&
        !menuBtnRef.current.contains(t)
      ) {
        setIsMenuOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsMenuOpen(false);
    }
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <li className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div
        role="button"
        tabIndex={0}
        className="relative flex w-full items-start justify-between gap-4 rounded-2xl p-4 hover:bg-gray-50"
        onClick={() => setOpen((v) => !v)}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500">
            <BookOpen size={22} className="text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{material.title}</h3>
            <p className="text-sm text-gray-500">{formatPostedAt(material.createdAt)}</p>
          </div>
        </div>

        <div className="relative ml-auto flex items-center gap-1">
          {open ? <ChevronUp className="text-gray-500" /> : <ChevronDown className="text-gray-500" />}
          <button
            ref={menuBtnRef}
            type="button"
            aria-haspopup="menu"
            aria-expanded={isMenuOpen}
            aria-label="Mở menu hành động"
            className="rounded p-1 text-gray-500 hover:bg-gray-100"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsMenuOpen((v) => !v);
            }}
          >
            <MoreVertical />
          </button>

          {isMenuOpen && (
            <div
              ref={menuRef}
              role="menu"
              aria-label="menu tài liệu"
              className="absolute right-0 top-8 z-10 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="block w-full px-4 py-3 text-left text-sm hover:bg-gray-50">Edit</button>
              <button className="block w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50">Delete</button>
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      {open && (
        <div className="px-6 py-4 space-y-4">
          {material.description && <MarkdownContent content={material.description} />}

          {allFiles.length > 0 && (
            <div className="space-y-2">
              {allFiles.map((f, i) => (
                <Link
                  key={i}
                  href={f}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl border border-gray-200 p-3 hover:bg-gray-50"
                >
                  <p className="flex items-center gap-2 text-blue-700 underline truncate">
                    <FileText size={18} /> {f}
                  </p>
                </Link>
              ))}
            </div>
          )}

          {allEmbeds.length > 0 && (
            <div className="space-y-3">
              {allEmbeds.map((u, i) => (
                <div key={i} className="overflow-hidden rounded-xl border border-gray-200">
                  <iframe
                    src={u}
                    className="h-56 w-full"
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-presentation"
                    title={`embed-${i}`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </li>
  );
}
