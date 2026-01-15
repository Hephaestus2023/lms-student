'use client';
import { useCallback } from 'react';

export const useAutosizeTextarea = (max = 200) => {
  return useCallback(
    (el: HTMLTextAreaElement | null) => {
      if (!el) return;
      el.style.height = '0px';
      el.style.height = Math.min(max, el.scrollHeight) + 'px';
    },
    [max]
  );
};
