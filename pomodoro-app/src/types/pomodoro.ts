import type { ColorThemeId } from '../constants/colorThemes';

export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export type CompletedSessionTitle = 'Session' | 'Break' | 'Long break';

export interface CompletedSession {
  id: string;
  title: CompletedSessionTitle;
  durationMinutes: number;
  completedAt: string;
}

export interface PomodoroSettings {
  theme: ColorThemeId;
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