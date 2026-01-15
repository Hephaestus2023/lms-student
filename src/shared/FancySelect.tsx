'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export type FancyOption = {
  value: string;
  label: string;
  icon?: React.ReactNode;
  hint?: string; // mô tả ngắn (optional)
};

interface FancySelectProps {
  value: string;
  onChange: (v: string) => void;
  options: FancyOption[];
  className?: string; // class của wrapper
  buttonClassName?: string;
  widthClass?: string; // ví dụ 'w-48'
  ariaLabel?: string;
}

export default function FancySelect({
  value,
  onChange,
  options,
  className = '',
  buttonClassName = '',
  widthClass = 'w-48',
  ariaLabel,
}: FancySelectProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  // đóng khi click ra ngoài
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // keyboard
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % options.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i - 1 + options.length) % options.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const picked = options[active];
      if (picked) onChange(picked.value);
      setOpen(false);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.children[active] as HTMLElement | undefined;
    el?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const selected = options.find((o) => o.value === value) ?? options[0];

  return (
    <div ref={wrapRef} className={`relative ${widthClass} ${className}`} onKeyDown={onKeyDown}>
      {/* Nút mở menu */}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm
                    hover:bg-gray-50 focus:border-blue-500 focus:outline-none ${buttonClassName}`}
      >
        <span className="flex min-w-0 items-center gap-2">
          {selected?.icon}
          <span className="truncate">{selected?.label}</span>
        </span>
        <ChevronDown size={16} className="text-gray-400" />
      </button>

      {/* Menu */}
      {open && (
        <ul
          ref={listRef}
          role="listbox"
          tabIndex={-1}
          className="absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-xl border border-gray-200 bg-white p-1 shadow-lg"
        >
          {options.map((opt, i) => {
            const isSel = opt.value === value;
            const isAct = i === active;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSel}
                onMouseEnter={() => setActive(i)}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2
                  ${isSel ? 'bg-blue-600 text-white' : isAct ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
              >
                <div className="flex items-center gap-2">
                  {opt.icon}
                  <div className="min-w-0">
                    <div className="truncate">{opt.label}</div>
                    {opt.hint && !isSel && <div className="truncate text-xs text-gray-500">{opt.hint}</div>}
                  </div>
                </div>
                {isSel && <Check size={16} className="shrink-0" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
