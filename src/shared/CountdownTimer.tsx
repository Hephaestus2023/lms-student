'use client';
import { useCountdown } from '@/hooks/courses/useCountdown';
import React, { useEffect } from 'react';
import { Timer, Hourglass, AlertTriangle } from 'lucide-react';

export type CountdownTimerProps = {
  timeLimit: number;
  id: string;
  onFinish?: () => void;
  clearOnFinish?: boolean;
  enabled?: boolean;
  initIfMissing?: boolean;
  onTick: (seconds: number) => void;
};

const CountdownTimer: React.FC<CountdownTimerProps> = ({
  timeLimit,
  id,
  onFinish,
  clearOnFinish = true,
  onTick,
  initIfMissing = false,
}) => {
  const { secondsLeft } = useCountdown({
    timeLimit,
    id,
    onFinish,
    clearOnFinish,
    initIfMissing,
  });

  useEffect(() => {
    if (typeof secondsLeft === 'number') {
      const elapsed = Math.min(timeLimit, Math.max(0, timeLimit - secondsLeft));
      onTick(elapsed);
    }
  }, [secondsLeft, timeLimit, onTick]);

  const ratio =
    typeof secondsLeft === 'number' && timeLimit > 0 ? Math.max(0, Math.min(1, secondsLeft / timeLimit)) : 1;

  let wrapColor = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  let Icon = Timer;
  if (ratio <= 0.5 && ratio > 0.2) {
    wrapColor = 'bg-amber-50 text-amber-700 border-amber-200';
    Icon = Hourglass;
  } else if (ratio <= 0.2) {
    wrapColor = 'bg-rose-50 text-rose-700 border-rose-200';
    Icon = AlertTriangle;
  }

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const display = formatTime(secondsLeft || 0);

  return (
    <div
      className={`inline-flex r items-center gap-2 rounded-xl border px-3 py-2 font-mono text-xl ${wrapColor}`}
      aria-label="Countdown"
    >
      <Icon className="w-5 h-5" />
      <span className="font-bold tabular-nums">{display}</span>
    </div>
  );
};

export default CountdownTimer;

export const clearTimer = (id: string) => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(`quiz_start_${id}`);
};
