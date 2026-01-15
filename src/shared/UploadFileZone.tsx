'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useCommonTranslation } from '@/hooks/useTranslation';

type AcceptKey =
  | 'document'
  | 'documents'
  | 'image'
  | 'images'
  | 'video'
  | 'videos'
  | 'audio'
  | 'audios'
  | 'archive'
  | 'archives'
  | 'spreadsheet'
  | 'spreadsheets'
  | 'presentation'
  | 'presentations'
  | 'pdf'
  | 'code';

const ACCEPT_PRESETS = {
  document: {
    'text/plain': ['.txt', '.md'],
    'application/msword': ['.doc'],
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    'application/pdf': ['.pdf'],
    'application/rtf': ['.rtf'],
  },
  image: { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'] },
  video: { 'video/*': ['.mp4', '.webm', '.mkv', '.mov'] },
  audio: { 'audio/*': ['.mp3', '.wav', '.m4a', '.flac'] },
  archive: {
    'application/zip': ['.zip'],
    'application/x-7z-compressed': ['.7z'],
    'application/x-rar-compressed': ['.rar'],
    'application/x-tar': ['.tar'],
    'application/gzip': ['.gz'],
  },
  spreadsheet: {
    'text/csv': ['.csv'],
    'application/vnd.ms-excel': ['.xls'],
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
  },
  presentation: {
    'application/vnd.ms-powerpoint': ['.ppt'],
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
  },
  pdf: { 'application/pdf': ['.pdf'] },
  code: {
    'application/json': ['.json'],
    'text/markdown': ['.md'],
    'text/javascript': ['.js', '.mjs'],
    'text/typescript': ['.ts', '.tsx'],
    'text/x-python': ['.py'],
    'text/x-csrc': ['.c', '.h'],
    'text/x-c++src': ['.cpp', '.hpp', '.cc'],
    'application/x-sh': ['.sh'],
    'text/x-shellscript': ['.sh'],
    'text/html': ['.html', '.htm'],
    'text/css': ['.css'],
  },
};

const normalizeKey = (key: AcceptKey) => {
  const map: Record<AcceptKey, keyof typeof ACCEPT_PRESETS> = {
    document: 'document',
    documents: 'document',
    image: 'image',
    images: 'image',
    video: 'video',
    videos: 'video',
    audio: 'audio',
    audios: 'audio',
    archive: 'archive',
    archives: 'archive',
    spreadsheet: 'spreadsheet',
    spreadsheets: 'spreadsheet',
    presentation: 'presentation',
    presentations: 'presentation',
    pdf: 'pdf',
    code: 'code',
  };
  return map[key];
};

const buildAcceptFromPresets = (accepts?: AcceptKey[]) => {
  if (!accepts?.length) return undefined;
  const merged: Record<string, string[]> = {};
  for (const raw of accepts) {
    const key = normalizeKey(raw);
    const preset = ACCEPT_PRESETS[key];
    if (!preset) continue;
    for (const [mime, exts] of Object.entries(preset) as [string, readonly string[]][]) {
      if (!merged[mime]) merged[mime] = [];
      for (const ext of exts) {
        if (!merged[mime].includes(ext)) merged[mime].push(ext);
      }
    }
  }
  return Object.keys(merged).length ? merged : undefined;
};

type DragIntent = 'none' | 'external-file' | 'internal-custom';

type UploadFileZoneProps = {
  onFilesSelected?: (files: File[]) => void;
  accept?: Record<string, string[]>;
  accepts?: AcceptKey[];
  zIndexActive?: string;
  additionalDragTypes?: string[];
  externalOverlayLabel?: string; // Tiêu đề lớn khi kéo file từ OS
  internalOverlayLabel?: string; // Tiêu đề lớn khi kéo nội bộ
  borderRadiusClassName?: string;
};

export default function UploadFileZone({
  onFilesSelected,
  accept,
  accepts,
  zIndexActive = 'z-50',
  additionalDragTypes = ['application/x-file-path'],
  externalOverlayLabel,
  internalOverlayLabel,
  borderRadiusClassName = 'rounded-lg',
}: UploadFileZoneProps) {
  const { t: tCommon } = useCommonTranslation();
  const [isDragActive, setIsDragActive] = useState(false);
  const [dragIntent, setDragIntent] = useState<DragIntent>('none');
  const dragDepthCounterRef = useRef(0);

  const resolvedAccept = accepts?.length ? buildAcceptFromPresets(accepts) : accept;

  const handleDropFiles = useCallback(
    (acceptedFiles: File[]) => {
      dragDepthCounterRef.current = 0;
      setIsDragActive(false);
      setDragIntent('none');
      onFilesSelected?.(acceptedFiles);
    },
    [onFilesSelected]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: handleDropFiles,
    accept: resolvedAccept,
    noClick: true,
    noKeyboard: true,
    disabled: dragIntent !== 'external-file',
  });

  useEffect(() => {
    const handleWindowDragEnter = (event: DragEvent) => {
      const types = Array.from(event.dataTransfer?.types ?? []);
      const hasExternalFiles = types.includes('Files');
      const hasInternalCustom = additionalDragTypes.some((t) => types.includes(t));
      if (!hasExternalFiles && !hasInternalCustom) return;

      dragDepthCounterRef.current += 1;
      setIsDragActive(true);
      setDragIntent(hasExternalFiles ? 'external-file' : 'internal-custom');
    };

    const handleWindowDragLeave = () => {
      dragDepthCounterRef.current = Math.max(0, dragDepthCounterRef.current - 1);
      if (dragDepthCounterRef.current === 0) {
        setIsDragActive(false);
        setDragIntent('none');
      }
    };

    const handleWindowDrop = () => {
      dragDepthCounterRef.current = 0;
      setIsDragActive(false);
      setDragIntent('none');
    };

    window.addEventListener('dragenter', handleWindowDragEnter);
    window.addEventListener('dragleave', handleWindowDragLeave);
    window.addEventListener('drop', handleWindowDrop);
    return () => {
      window.removeEventListener('dragenter', handleWindowDragEnter);
      window.removeEventListener('dragleave', handleWindowDragLeave);
      window.removeEventListener('drop', handleWindowDrop);
    };
  }, [additionalDragTypes]);

  const isExternal = isDragActive && dragIntent === 'external-file';
  // const isInternal = isDragActive && dragIntent === "internal-custom";

  const titleText =
    (isExternal ? externalOverlayLabel : internalOverlayLabel) ?? tCommon('chat.drop_title') ?? 'Thêm bất kỳ điều gì';
  const subtitleText = isExternal
    ? (tCommon('chat.drop_subtitle_files') ?? 'Thả bất kỳ tệp nào vào đây để thêm vào cuộc trò chuyện')
    : 'Thả từ cây tệp để chèn tên tệp';

  return (
    <div
      {...getRootProps({
        className: `
          absolute inset-0
          ${isDragActive ? zIndexActive : ''}
          ${isExternal ? 'pointer-events-auto' : 'pointer-events-none'}
        `,
      })}
      aria-hidden={!isDragActive}
    >
      <input {...getInputProps()} />

      {/* nền mờ nhẹ trong phạm vi cha */}
      {isDragActive && (
        <div
          className={`
            absolute inset-0 ${borderRadiusClassName}
            ${isExternal ? 'bg-theme-surface' : 'bg-theme-surface'}
            transition-colors
          `}
        />
      )}

      {/* khối trung tâm: icon + tiêu đề + mô tả (không chặn sự kiện) */}
      {isDragActive && (
        <div className="absolute inset-0 flex items-center  justify-center pointer-events-none" aria-hidden>
          <div className="flex flex-col items-center gap-3 text-center">
            {/* minh hoạ: 3 thẻ bay đơn giản bằng SVG inline */}
            <svg
              viewBox="0 0 64 64"
              width="84"
              height="84"
              className={`${isExternal ? 'text-sky-500' : 'text-indigo-500'}`}
              fill="currentColor"
              aria-hidden
            >
              <path d="M12 28a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6v-8Z" opacity=".25" />
              <path d="M34 12a5 5 0 0 1 5-5h9a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5v-7Z" opacity=".35" />
              <path d="M36 36a7 7 0 0 1 7-7h11a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H43a7 7 0 0 1-7-7V36Z" />
            </svg>

            <div className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-800">{titleText}</div>
            <div className="text-sm md:text-base text-slate-600 max-w-[640px]">{subtitleText}</div>
          </div>
        </div>
      )}
    </div>
  );
}
