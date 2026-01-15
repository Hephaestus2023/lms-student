'use client';

import React, { useRef, useState } from 'react';
import { HardDrive, Youtube, Upload, Link as LinkIcon, Check, X } from 'lucide-react';

type AttachmentKind = 'drive' | 'youtube' | 'upload' | 'link';

type Props = {
  onUploadFile?: (file: File) => void;
  onLink?: (url: string) => void;
  onYouTube?: (embedUrl: string) => void;
  onDrive?: () => void;
  onCreateDoc?: () => void;

  enabled?: AttachmentKind[];
  className?: string;
};

function toYouTubeEmbed(url: string): string | null {
  try {
    const u = new URL(url);
    if (!/^(www\.)?youtube\.com$|^youtu\.be$/.test(u.hostname)) return null;

    // https://youtu.be/ID
    if (u.hostname === 'youtu.be') {
      const id = u.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    // https://www.youtube.com/watch?v=ID
    if (u.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${u.searchParams.get('v')}`;
    }
    return null;
  } catch {
    return null;
  }
}

function isValidUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return ['http:', 'https:'].includes(u.protocol);
  } catch {
    return false;
  }
}

const DEFAULT_ENABLED: AttachmentKind[] = ['drive', 'youtube', 'upload', 'link'];

export default function AttachedPicker({
  onUploadFile,
  onLink,
  onYouTube,
  onDrive,
  className = '',
  enabled = DEFAULT_ENABLED,
}: Props) {
  const enabledSet = new Set<AttachmentKind>(enabled.length ? enabled : []);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [linkMode, setLinkMode] = useState<'none' | 'link' | 'youtube'>('none');
  const [urlValue, setUrlValue] = useState('');

  // Actions
  const ALL_ACTIONS = [
    {
      key: 'drive',
      label: 'Drive',
      Icon: HardDrive,
      onClick: () => onDrive?.(),
      visible: enabledSet.has('drive'),
    },
    {
      key: 'youtube',
      label: 'YouTube',
      Icon: Youtube,
      onClick: () => {
        setLinkMode('youtube');
        setUrlValue('');
      },
      visible: enabledSet.has('youtube'),
    },
    {
      key: 'upload',
      label: 'Upload',
      Icon: Upload,
      onClick: () => fileInputRef.current?.click(),
      visible: enabledSet.has('upload'),
    },
    {
      key: 'link',
      label: 'Link',
      Icon: LinkIcon,
      onClick: () => {
        setLinkMode('link');
        setUrlValue('');
      },
      visible: enabledSet.has('link'),
    },
  ];

  const actions = ALL_ACTIONS.filter((a) => a.visible);

  const submitUrl = () => {
    if (linkMode === 'link') {
      if (!isValidUrl(urlValue) || !onLink) return;
      onLink(urlValue.trim());
    } else if (linkMode === 'youtube') {
      const embed = toYouTubeEmbed(urlValue.trim());
      if (!embed || !onYouTube) return;
      onYouTube(embed);
    }
    setUrlValue('');
    setLinkMode('none');
  };

  const showActions = actions.length > 0;

  return (
    <div className={`rounded-xl border border-gray-200 p-4 ${className}`}>
      {showActions && (
        <div className="flex flex-wrap items-center justify-center gap-6">
          {actions.map(({ key, label, Icon, onClick }) => (
            <button key={key} type="button" onClick={onClick} className="group flex w-20 flex-col items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white shadow-sm transition group-hover:border-gray-400">
                <Icon className="h-5 w-5 text-gray-700" />
              </span>
              <span className="text-sm text-gray-800">{label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file && onUploadFile) onUploadFile(file);
          if (fileInputRef.current) fileInputRef.current.value = '';
        }}
      />

      {/* Inline URL box */}

      <div
        className={`overflow-hidden transition-all flex items-center gap-1 duration-300 ease-in-out ${
          linkMode !== 'none' ? 'max-h-20 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
        }`}
      >
        <input
          value={urlValue}
          onChange={(e) => setUrlValue(e.target.value)}
          placeholder={linkMode === 'link' ? 'Dán URL…' : 'Dán URL YouTube…'}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
        <button
          type="button"
          onClick={submitUrl}
          disabled={!urlValue.trim() || (linkMode === 'link' ? !isValidUrl(urlValue) : !toYouTubeEmbed(urlValue))}
          className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Check className="h-4 w-4" /> Thêm
        </button>
        <button
          type="button"
          onClick={() => {
            setLinkMode('none');
            setUrlValue('');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
        >
          <X className="h-4 w-4" /> Hủy
        </button>
      </div>
    </div>
  );
}
