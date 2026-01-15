'use client';
import { useEffect, useMemo, useRef, useState } from 'react';

export type UseCountdownOptions = {
  timeLimit: number;
  id: string;
  onFinish?: () => void;
  clearOnFinish?: boolean;
  keyPrefix?: string;
  initIfMissing?: boolean;
};

const STATUS_KEY = (id: string) => `TEST_STATUS_${id}`;

const formatMmSs = (seconds: number) => {
  const minute = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const second = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');
  return `${minute}:${second}`;
};

export function useCountdown({
  timeLimit,
  id,
  onFinish,
  clearOnFinish = true,
  keyPrefix = 'quiz_start_',
  initIfMissing = true,
}: UseCountdownOptions) {
  const [timeLeft, setTimeLeft] = useState<number>(timeLimit);
  const finishedRef = useRef(false);
  const keyRef = useRef(`${keyPrefix}${id}`);

  useEffect(() => {
    keyRef.current = `${keyPrefix}${id}`;
  }, [id, keyPrefix]);

  const readOrInitStartAt = (allowInit: boolean) => {
    if (typeof window === 'undefined') return Date.now();
    const key = keyRef.current;
    let startAt = window.localStorage.getItem(key);
    const isInProgress = window.localStorage.getItem(STATUS_KEY(id)) === 'in_progress';
    if (!startAt) {
      if (!allowInit || !isInProgress) {
        return null;
      }
      startAt = Date.now().toString();
      window.localStorage.setItem(key, startAt);
    }
    return parseInt(startAt, 10);
  };

  const calcTimeLeft = (startAt: number) => Math.max(timeLimit - Math.floor((Date.now() - startAt) / 1000), 0);

  useEffect(() => {
    finishedRef.current = false;

    const startAt = readOrInitStartAt(initIfMissing);

    if (startAt === null) {
      setTimeLeft(timeLimit);
      return;
    }

    const tick = () => {
      const remain = calcTimeLeft(startAt);
      setTimeLeft(remain);

      if (remain <= 0 && !finishedRef.current) {
        finishedRef.current = true;
        if (typeof window !== 'undefined' && clearOnFinish) {
          window.localStorage.removeItem(keyRef.current);
        }
        onFinish?.();
      }
    };

    tick();
    const intervalId = setInterval(tick, 1000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') tick();
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibility);
    }

    return () => {
      clearInterval(intervalId);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
    };
  }, [id, timeLimit, clearOnFinish, onFinish, initIfMissing]);

  const clear = () => {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(keyRef.current);
  };

  const reset = () => {
    if (typeof window === 'undefined') return;
    finishedRef.current = false;
    window.localStorage.setItem(keyRef.current, Date.now().toString());
    setTimeLeft(timeLimit);
  };

  const secondsLeft = timeLeft;
  const elapsedSeconds = useMemo(
    () => Math.min(timeLimit, Math.max(0, timeLimit - secondsLeft)),
    [timeLimit, secondsLeft]
  );
  const percent = useMemo(() => (timeLimit > 0 ? (elapsedSeconds / timeLimit) * 100 : 0), [elapsedSeconds, timeLimit]);

  const mmss = useMemo(() => formatMmSs(secondsLeft), [secondsLeft]);

  const stateClass =
    secondsLeft <= 10 ? 'text-red-600 animate-pulse' : secondsLeft <= 60 ? 'text-orange-500' : 'text-green-600';

  return {
    timeLeft: secondsLeft,
    secondsLeft,
    mmss,
    stateClass,
    elapsedSeconds,
    percent,
    reset,
    clear,
  };
}
