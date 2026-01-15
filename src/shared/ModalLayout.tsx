'use client';

import { X } from 'lucide-react';
import React, { ReactNode, useId } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;

  title?: ReactNode;
  isShowCloseButton?: boolean;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  overlayClassName?: string;
}

const ModalLayout: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  isShowCloseButton = true,
  className = '',
  headerClassName = '',
  contentClassName = 'p-0 md:p-5',
  overlayClassName = 'fixed inset-0 z-[100] flex items-center justify-center w-full h-full bg-black/50',
}) => {
  const titleId = useId();
  if (!isOpen) return null;

  return createPortal(
    <div
      className={overlayClassName}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
    >
      <div
        className={`relative overflow-hidden rounded-lg shadow ${className}`}
        onClick={(event) => event.stopPropagation()}
      >
        {(title || isShowCloseButton) && (
          <div
            className={`flex sticky top-0 bg-theme-bg backdrop-blur-sm items-center justify-between gap-3 border-b px-4 py-3 ${headerClassName}`}
          >
            <div className="min-h-[1rem]">
              {title && (
                <h3 id={titleId} className="text-base md:text-lg font-semibold">
                  {title}
                </h3>
              )}
            </div>

            {isShowCloseButton && (
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-md p-1.5 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Close"
              >
                <X className="h-5 w-5 text-primary-neutral-500" />
              </button>
            )}
          </div>
        )}

        <div className={contentClassName}>{children}</div>
      </div>
    </div>,
    document.body
  );
};

export default ModalLayout;
