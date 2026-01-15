'use client';
import React, { useMemo, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import UploadFileZone from '@/shared/UploadFileZone';
import { Paperclip, Upload, X } from 'lucide-react';
import { useCommonTranslation, useCourseTranslation } from '@/hooks/useTranslation';
import { toast } from 'react-toastify';

interface AssignmentSubmitFormProps {
  text: string;
  files: File[];
  setText: (text: string) => void;
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
  handleFilesDropped: (selected: File[]) => void;
  onSubmit: () => void;
  isPending: boolean;
}

const AssignmentSubmitForm: React.FC<AssignmentSubmitFormProps> = ({
  text,
  files,
  setText,
  setFiles,
  handleFilesDropped,
  onSubmit,
  isPending,
}) => {
  const nativeFileRef = useRef<HTMLInputElement | null>(null);
  const { t: tCourse } = useCourseTranslation();
  const { t: tCommon } = useCommonTranslation();

  const canSubmit = useMemo(() => text.trim().length > 0 || files.length > 0, [text, files.length]);

  const selectFile = () => nativeFileRef.current?.click();

  const onNativeChosen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = Array.from(e.target.files ?? []);
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB

    const validFiles = chosen.filter((file) => {
      if (file.size > MAX_SIZE) {
        toast.warn(tCommon('toast.upload.limit'));
        return false;
      }
      return true;
    });

    if (validFiles.length) {
      handleFilesDropped(validFiles);
    } else if (chosen.length > 0) {
      toast.warn(tCommon('toast.upload.limit'));
    }
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <Card className="border-gray-200">
      <CardHeader>
        <CardTitle className="text-lg">{tCourse('chat.submit_quiz')}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">{tCourse('chat.submit_content')}</label>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={tCourse('chat.submit_content_placeholder')}
            className="min-h-[120px] resize-y"
          />
        </div>

        <div className="relative rounded-lg border border-dashed border-gray-300 bg-gray-50 px-4 py-6">
          <UploadFileZone
            onFilesSelected={handleFilesDropped}
            accepts={['document', 'pdf']}
            externalOverlayLabel="Thả tệp vào đây để đính kèm"
            internalOverlayLabel="Thả từ cây tệp để chèn"
            borderRadiusClassName="rounded-lg"
          />

          <div className="pointer-events-auto text-center">
            <Upload className="mx-auto mb-2 h-5 w-5" />
            <p className="mb-2 text-sm text-gray-700">{tCourse('file.drag_drop')}</p>
            <Button variant="outline" size="sm" type="button" onClick={selectFile}>
              {tCourse('file.select_file')}
            </Button>
            <input
              ref={nativeFileRef}
              type="file"
              className="hidden"
              multiple
              onChange={onNativeChosen}
              accept=".pdf,.doc,.docx"
            />
          </div>
        </div>

        {files.length > 0 && (
          <ul className="mt-3 divide-y rounded-md border">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${file.size}-${index}`}
                className="flex items-center justify-between gap-3 px-3 py-2"
              >
                <div className="min-w-0 flex items-center gap-2">
                  <Paperclip className="h-4 w-4 text-gray-500" />
                  <span className="truncate">{file.name}</span>
                  <span className="shrink-0 text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                </div>
                <button className="rounded p-1 hover:bg-gray-100" onClick={() => removeFile(index)}>
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="pt-2 w-full flex flex-col ">
          <Button onClick={onSubmit} disabled={!canSubmit || isPending} className="min-w-[120px]">
            {isPending ? tCourse('chat.submitting') : tCourse('chat.submit_quiz')}
          </Button>
          {!canSubmit && <p className="mt-2 text-xs text-gray-500">{tCourse('file.submit_desc')}</p>}
        </div>
      </CardContent>
    </Card>
  );
};

export default AssignmentSubmitForm;
