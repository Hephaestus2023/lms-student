import React from 'react';

interface FallbackErrorProps {
  message: string;
  errorMessage?: string | undefined;
  onRetry: () => void;
}

const FallbackError = ({ message, errorMessage, onRetry }: FallbackErrorProps) => {
  return (
    <div className="col-span-full bg-red-50 border border-red-200 text-red-700 rounded-md p-4">
      <p className="font-medium mb-2">{message}</p>
      <p className="text-sm opacity-80">{errorMessage}</p>
      <button
        onClick={() => onRetry()}
        className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700"
      >
        Thử lại
      </button>
    </div>
  );
};

export default FallbackError;
