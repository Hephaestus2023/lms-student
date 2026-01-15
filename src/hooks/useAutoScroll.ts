import { useEffect, useRef, useState } from 'react';

export function useAutoScroll() {
  const listRef = useRef<HTMLDivElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const [stickyHeight, setStickyHeight] = useState(88);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const onScroll = () => {
      const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - stickyHeight - 64;
      setAutoScroll(nearBottom);
    };
    el.addEventListener('scroll', onScroll, { passive: true } as any);
    onScroll();
    return () => el.removeEventListener('scroll', onScroll as any);
  }, [stickyHeight]);

  const scrollToEnd = () => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };

  return { listRef, endRef, autoScroll, setStickyHeight, stickyHeight, scrollToEnd };
}
