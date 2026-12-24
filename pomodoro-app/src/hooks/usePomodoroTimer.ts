import { useCallback, useEffect, useRef, useState } from 'react';
import type { PomodoroSettings, TimerMode } from '../types/pomodoro';

interface UsePomodoroTimerOptions {
  settings: PomodoroSettings;
  onSessionComplete?: (completedMode: TimerMode) => void;
}

const getDurationMs = (mode: TimerMode, settings: PomodoroSettings): number => {
  const minutesMap: Record<TimerMode, number> = {
    focus: settings.focusMinutes,
    shortBreak: settings.shortBreakMinutes,
    longBreak: settings.longBreakMinutes,
  };
  return minutesMap[mode] * 60 * 1000;
};

export function usePomodoroTimer({
  settings,
  onSessionComplete,
}: UsePomodoroTimerOptions) {
  const [mode, setMode] = useState<TimerMode>('focus');
  const [remainingMs, setRemainingMs] = useState<number>(() =>
    getDurationMs('focus', settings)
  );
  const [isRunning, setIsRunning] = useState(false);
  const [completedFocusSessions, setCompletedFocusSessions] = useState(0);

  const endTimeRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onSessionComplete);

  // Keep latest callback without restarting the timer effect
  useEffect(() => {
    onCompleteRef.current = onSessionComplete;
  }, [onSessionComplete]);

  const totalMs = getDurationMs(mode, settings);

  const getNextMode = useCallback(
    (currentMode: TimerMode, currentCompleted: number): TimerMode => {
      if (currentMode !== 'focus') return 'focus';
      const nextCompleted = currentCompleted + 1;
      return nextCompleted % settings.longBreakInterval === 0
        ? 'longBreak'
        : 'shortBreak';
    },
    [settings.longBreakInterval]
  );

  const switchMode = useCallback(
    (nextMode: TimerMode, autoStart = false) => {
      const nextDuration = getDurationMs(nextMode, settings);
      setMode(nextMode);
      setRemainingMs(nextDuration);

      if (autoStart) {
        endTimeRef.current = Date.now() + nextDuration;
        setIsRunning(true);
      } else {
        endTimeRef.current = null;
        setIsRunning(false);
      }
    },
    [settings]
  );

  const start = useCallback(() => {
    if (isRunning) return;
    endTimeRef.current = Date.now() + remainingMs;
    setIsRunning(true);
  }, [isRunning, remainingMs]);

  const pause = useCallback(() => {
    if (!isRunning || endTimeRef.current === null) return;
    const leftover = Math.max(0, endTimeRef.current - Date.now());
    endTimeRef.current = null;
    setRemainingMs(leftover);
    setIsRunning(false);
  }, [isRunning]);

  const reset = useCallback((nextSettings: PomodoroSettings = settings) => {
    endTimeRef.current = null;
    setIsRunning(false);
    setRemainingMs(getDurationMs(mode, nextSettings));
  }, [mode, settings]);

  const skip = useCallback(() => {
    const nextMode = getNextMode(mode, completedFocusSessions);
    if (mode === 'focus') {
      setCompletedFocusSessions((prev) => prev + 1);
    }
    switchMode(nextMode, false);
  }, [mode, completedFocusSessions, getNextMode, switchMode]);

  // Core drift-free tick loop
  useEffect(() => {
    if (!isRunning || endTimeRef.current === null) return;

    const handleComplete = () => {
      endTimeRef.current = null;

      const nextMode = getNextMode(mode, completedFocusSessions);
      if (mode === 'focus') {
        setCompletedFocusSessions((prev) => prev + 1);
      }

      const shouldAutoStart =
        nextMode === 'focus'
          ? settings.autoStartFocus
          : settings.autoStartBreaks;

      switchMode(nextMode, shouldAutoStart);
      onCompleteRef.current?.(mode);
    };

    const tick = () => {
      if (endTimeRef.current === null) return;
      const diff = endTimeRef.current - Date.now();

      if (diff <= 0) {
        setRemainingMs(0);
        handleComplete();
      } else {
        setRemainingMs(diff);
      }
    };

    const intervalId = window.setInterval(tick, 200);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') tick();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [
    isRunning,
    mode,
    completedFocusSessions,
    settings.autoStartBreaks,
    settings.autoStartFocus,
    getNextMode,
    switchMode,
  ]);

  const progress = totalMs > 0 ? (totalMs - remainingMs) / totalMs : 0;

  return {
    mode,
    remainingMs,
    totalMs,
    progress,
    isRunning,
    completedFocusSessions,
    start,
    pause,
    reset,
    skip,
    switchMode,
  };
}