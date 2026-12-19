import { useEffect } from 'react';
import type { TimerMode } from '../types/pomodoro';
import { formatTime } from '../utils/formatTime';

const MODE_LABELS: Record<TimerMode, string> = {
  focus: 'Focus',
  shortBreak: 'Short Break',
  longBreak: 'Long Break',
};

export function useDocumentTitle(
  remainingMs: number,
  mode: TimerMode,
  isRunning: boolean
) {
  useEffect(() => {
    document.title = isRunning
      ? `${formatTime(remainingMs)} • ${MODE_LABELS[mode]}`
      : 'Pomodoro Timer';

    return () => {
      document.title = 'Pomodoro Timer';
    };
  }, [remainingMs, mode, isRunning]);
}