import { Inbox } from 'lucide-react';
import React from 'react';

interface FallBackEmptyProps {
  message: string;
}

const FallBackEmpty = ({ message }: FallBackEmptyProps) => {
  return (
    <div className="flex w-full h-full flex-col items-center justify-center">
      <div className="col-span-full flex flex-col items-center justify-center bg-transparent p-4">
        <Inbox className="text-slate-400 w-10 h-10 mb-2" />
        <p className="text-slate-400">{message}</p>
      </div>
    </div>
  );
};

export default FallBackEmpty;
