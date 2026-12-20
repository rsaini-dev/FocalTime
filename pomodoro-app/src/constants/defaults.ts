import soundUrl from '../assets/sounds/bell.mp3'
import type { PomodoroSettings } from '../types/pomodoro'

export const DEFAULT_SETTINGS: PomodoroSettings = {
  theme: 'light',
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartFocus: false,
  soundEnabled: true,
}

export const SETTINGS_STORAGE_KEY = 'pomodoro-settings'
export const SESSION_HISTORY_STORAGE_KEY = 'pomodoro-session-history'
export const SOUND_URL = soundUrl
