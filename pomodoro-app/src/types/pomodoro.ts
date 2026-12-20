export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export interface PomodoroSettings {
  theme: 'light' | 'dark';
  focusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  longBreakInterval: number;
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
  soundEnabled: boolean;
}

export interface TimerSnapshot {
  mode: TimerMode;
  remainingMs: number;
  totalMs: number;
  progress: number; // 0 to 1
  isRunning: boolean;
  completedFocusSessions: number;
}