'use client';
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

type CardListVariant = 'chips' | 'summary';

export type CardListItem = {
  id?: string | number;
  label: string;
  subLabel?: string;
  children?: Array<{ label: string }>;
  disabled?: boolean;
};

type CardListInfoProps = {
  title: string;
  icon?: React.ReactNode;
  items: CardListItem[];
  className?: string;
  variant?: CardListVariant;
  numbered?: boolean;
  defaultExpandedIds?: Array<string | number>;
  onItemClick?: (item: CardListItem, index: number) => void;
  onItemHover?: (item: CardListItem, index: number) => void;
};

const CardListInfo: React.FC<CardListInfoProps> = ({
  title,
  icon,
  items,
  className = '',
  variant = 'chips',
  numbered = true,
  defaultExpandedIds = [],
  onItemClick,
  onItemHover,
}) => {
  const [expanded, setExpanded] = useState<Record<string | number, boolean>>(() =>
    Object.fromEntries(defaultExpandedIds.map((id) => [id, true]))
  );

  const toggle = (id: string | number | undefined) => {
    if (id === undefined) return;
    setExpanded((s) => ({ ...s, [id]: !s[id] }));
  };

  return (
    <div className={['rounded-md border border-theme-primary shadow-sm p-4 sm:p-5 bg-white', className].join(' ')}>
      <div className="flex items-center gap-2 mb-3">
        {icon && <span className="text-theme-secondary">{icon}</span>}
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>

      {variant === 'chips' ? (
        <div className="flex flex-wrap gap-2">
          {items.map((it, idx) => (
            <div
              key={it.id ?? idx}
              onClick={() => !it.disabled && onItemClick?.(it, idx)}
              onMouseEnter={() => onItemHover?.(it, idx)}
              className={['px-3 py-1.5 rounded-xl border text-sm'].join(' ')}
            >
              {it.label}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3 ">
          {items.map((it, idx) => {
            const hasChildren = !!it.children?.length;
            const open = expanded[it.id ?? idx] ?? false;

            return (
              <div key={it.id ?? idx} className="group">
                <div
                  onClick={() => {
                    onItemClick?.(it, idx);
                    if (hasChildren) toggle(it.id ?? idx);
                  }}
                  onMouseEnter={() => onItemHover?.(it, idx)}
                  className={['w-full text-left  ', 'px-3.5 py-3 sm:px-4 sm:py-3.5', 'flex items-center gap-3'].join(
                    ' '
                  )}
                >
                  {numbered && (
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-theme-secondary text-white text-sm font-semibold">
                      {idx + 1}
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-gray-900 font-medium">{it.label}</div>
                    {it.subLabel && <div className="text-xs text-gray-500">{it.subLabel}</div>}
                  </div>

                  {hasChildren && (
                    <ChevronDown className={['transition-transform flex-none', open ? 'rotate-180' : ''].join(' ')} />
                  )}
                </div>

                {hasChildren && open && (
                  <ul className="mt-2 ml-10 space-y-1.5">
                    {it.children!.map((c, cIdx) => (
                      <li
                        key={cIdx}
                        className="text-sm text-gray-700 bg-gray-100 p-2 rounded-md leading-6 pl-3 border-l-2 border-blue-200"
                      >
                        {c.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CardListInfo;
