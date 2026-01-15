import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCourseTranslation } from '@/hooks/useTranslation';
import { downloadFile, previewFile } from '@/services/courses/courseFileService';
import MarkdownContent from '@/shared/MarkdownContent';
import { ISubmission } from '@/types/Course';
import { getFileNameFromPath } from '@/utils/format/fileUtils';
import { CheckCircle, Download, Paperclip } from 'lucide-react';
import React from 'react';

interface SubmissionProps {
  prevSubmission: ISubmission;
}

const Submission = ({ prevSubmission }: SubmissionProps) => {
  const { t: tCourse } = useCourseTranslation();

  console.log(prevSubmission);

  const handleDownLoadFile = async (path: string) => {
    const response = await downloadFile(path);

    const mime = response.headers['content-type'] || 'application/octet-stream';
    const disposition = response.headers['content-disposition'];
    let filename = getFileNameFromPath(path);
    if (disposition) {
      const match = disposition.match(/filename="(.+)"/);
      if (match && match[1]) {
        filename = match[1].split('/').pop() || match[1];
      }
    }

    const blob = new Blob([response.data], { type: mime });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();

    window.URL.revokeObjectURL(url);
  };

  const handleViewFile = async (path: string) => {
    const response = await previewFile(path);
    const mime = response.headers['content-type'];

    if (mime.includes('msword') || mime.includes('wordprocessingml')) {
      await handleDownLoadFile(path);
      return;
    }

    const blob = new Blob([response.data], { type: mime });
    const url = URL.createObjectURL(blob);
    window.open(url);
  };

  return (
    <Card className="border-emerald-200">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          {tCourse('chat.prev_submission')}
          <span className="ml-2 inline-flex items-center rounded-full border px-2 py-0.5 text-xs text-emerald-700 border-emerald-300 bg-emerald-50">
            {prevSubmission.status}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-sm font-medium text-gray-700 mb-1">{tCourse('submissions.score')}</p>
          <div className="rounded-md border bg-white p-3 text-sm text-gray-700">
            <span>{prevSubmission.point}</span>
          </div>
        </div>
        {prevSubmission.feedback && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">
              {prevSubmission.status === 'AI-GRADED'
                ? tCourse('submissions.ai_feedback')
                : tCourse('submissions.feedback')}
            </p>
            <div className="rounded-md border bg-white p-3 text-sm text-gray-700">
              <MarkdownContent content={prevSubmission.feedback} />
            </div>
          </div>
        )}
        {!!prevSubmission.submission_text && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">{tCourse('chat.content')}</p>
            <div className="rounded-md border bg-white p-3 text-sm text-gray-700">
              <MarkdownContent content={prevSubmission.submission_text} />
            </div>
          </div>
        )}

        {(prevSubmission.files?.length ?? 0) > 0 && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">{tCourse('chat.attachments')}</p>
            <ul className="mt-1 divide-y rounded-md">
              {prevSubmission.files?.map((file: string, i: number) =>
                file ? (
                  <li
                    key={i}
                    onClick={() => handleViewFile(file)}
                    className="flex cursor-pointer items-center gap-3 px-3 py-2"
                  >
                    <div className="group flex items-center gap-2 min-w-0 border p-2 rounded-md w-full">
                      <div className="flex items-center flex-1 min-w-0">
                        <Paperclip className="w-4 h-4 text-gray-500" />
                        <span className="truncate ml-1">{getFileNameFromPath(file)}</span>
                      </div>

                      <button
                        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownLoadFile(file);
                        }}
                      >
                        <Download className="w-4 h-4 text-gray-400 hover:text-gray-200" />
                      </button>
                    </div>
                  </li>
                ) : null
              )}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Submission;
