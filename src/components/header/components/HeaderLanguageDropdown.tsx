'use client';
import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function HeaderLanguageDropdown() {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const handleSelect = async (code: 'vi' | 'en') => {
    await i18n.changeLanguage(code);
    setOpen(false);
  };

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const label = i18n.language === 'vi' ? t('Vietnamese') : t('English');

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 cursor-pointer hover:bg-white/10 px-2 py-1 rounded-md transition-colors"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('change_language')}
      >
        <Globe className="w-5 h-5" />
        <span className="text-sm font-medium">{label}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-lg z-50"
          role="listbox"
        >
          <button
            role="option"
            aria-selected={i18n.language === 'vi'}
            onClick={() => handleSelect('vi')}
            className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors ${
              i18n.language === 'vi' ? 'bg-blue-50 text-blue-600' : ''
            }`}
          >
            Vietnamese
          </button>
          <button
            role="option"
            aria-selected={i18n.language === 'en'}
            onClick={() => handleSelect('en')}
            className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors ${
              i18n.language === 'en' ? 'bg-blue-50 text-blue-600' : ''
            }`}
          >
            English
          </button>
        </div>
      )}
    </div>
  );
}
