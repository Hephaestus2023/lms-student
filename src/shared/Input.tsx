import React, { useRef, useState, forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import clsx from 'clsx';
import { Paperclip } from 'lucide-react';

type BaseProps = {
  label?: string;
  error?: string;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;
  withFileUpload?: boolean;
  textarea?: boolean;
  onFileSelect?: (file: File) => void;
};

type InputProps = BaseProps &
  (
    | ({ textarea: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
    | ({ textarea?: false } & InputHTMLAttributes<HTMLInputElement>)
  );

export const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputProps>((props, ref) => {
  const {
    label,
    error,
    containerClassName,
    labelClassName,
    inputClassName,
    errorClassName,
    withFileUpload,
    textarea,
    onFileSelect,
    className,
    ...rest
  } = props;

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      onFileSelect?.(file);
    }
  };

  const inputStyles = clsx(
    'border border-gray-300 rounded-md px-3 py-2 w-full pr-12',
    'focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500',
    error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
    inputClassName,
    className
  );

  return (
    <div className={clsx('flex flex-col space-y-1', containerClassName)}>
      {label && <label className={clsx('text-sm font-medium text-gray-700', labelClassName)}>{label}</label>}

      <div className="relative w-full">
        {textarea ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            className={inputStyles + ' resize-y min-h-[100px]'}
            {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            className={inputStyles}
            {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          />
        )}

        {withFileUpload && (
          <>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-sm hover:underline"
            >
              <Paperclip />
            </button>
            <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} />
          </>
        )}
      </div>

      {selectedFile && <p className="text-xs text-gray-600">Đã chọn: {selectedFile.name}</p>}

      {error && <p className={clsx('text-xs text-red-500', errorClassName)}>{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
