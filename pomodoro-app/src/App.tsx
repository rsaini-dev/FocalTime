import { useCallback, useState } from 'react'
// import logo from './assets/logo.png'
import newlogo from './assets/newlogo.webp'
import './App.css'
import {
  DEFAULT_SETTINGS,
  SETTINGS_STORAGE_KEY,
  SOUND_URL,
} from './constants/defaults'
import { useAudioNotification } from './hooks/useAudioNotification'
import { useDocumentTitle } from './hooks/useDocumentTitle'
import { useLocalStorage } from './hooks/useLocalStorage'
import { usePomodoroTimer } from './hooks/usePomodoroTimer'
import type { PomodoroSettings, TimerMode } from './types/pomodoro'
import { formatTime } from './utils/formatTime'

const MODES: { id: TimerMode; label: string }[] = [
  { id: 'focus', label: 'Focus' },
  { id: 'shortBreak', label: 'Short break' },
  { id: 'longBreak', label: 'Long break' },
]

const MODE_LABELS: Record<TimerMode, string> = {
  focus: 'Focus session',
  shortBreak: 'Short break',
  longBreak: 'Long break',
}

function App() {
  const [settings, setSettings] = useLocalStorage<PomodoroSettings>(
    SETTINGS_STORAGE_KEY,
    DEFAULT_SETTINGS,
  )
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [draftSettings, setDraftSettings] = useState(settings)
  const { notify, requestNotificationPermission } = useAudioNotification(
    SOUND_URL,
    settings.soundEnabled,
  )

  const handleSessionComplete = useCallback(
    (completedMode: TimerMode) => {
      notify(
        `${MODE_LABELS[completedMode]} complete`,
        completedMode === 'focus'
          ? 'Your focus session is complete. Take a break.'
          : 'Your break is complete. Ready to focus again?',
      )
    },
    [notify],
  )

  const timer = usePomodoroTimer({
    settings,
    onSessionComplete: handleSessionComplete,
  })

  useDocumentTitle(timer.remainingMs, timer.mode, timer.isRunning)

  const openSettings = () => {
    setDraftSettings(settings)
    setSettingsOpen(true)
  }

  const saveSettings = () => {
    const durationsChanged =
      settings.focusMinutes !== draftSettings.focusMinutes ||
      settings.shortBreakMinutes !== draftSettings.shortBreakMinutes ||
      settings.longBreakMinutes !== draftSettings.longBreakMinutes

    setSettings(draftSettings)
    if (durationsChanged) timer.reset(draftSettings)
    setSettingsOpen(false)
  }

  const updateDuration = (
    key: 'focusMinutes' | 'shortBreakMinutes' | 'longBreakMinutes',
    value: string,
  ) => {
    const minutes = Math.min(120, Math.max(1, Number(value) || 1))
    setDraftSettings((current) => ({ ...current, [key]: minutes }))
  }

  const startTimer = () => {
    void requestNotificationPermission()
    timer.start()
  }

  const circumference = 2 * Math.PI * 142
  const dashOffset = circumference * (1 - timer.progress)

  return (
    <main className={`app-shell mode-${timer.mode}`}>
      <header className="topbar">
        <a className="brand" href="/" aria-label="Pomodoro home">
          <img className="brand-logo" src={newlogo} alt="Pomodoro" />
        </a>
        <button className="settings-button" onClick={openSettings} type="button">
          <span aria-hidden="true">⚙</span>
          Settings
        </button>
      </header>

      <section className="timer-card" aria-label="Pomodoro timer">
        <p className="eyebrow">MAKE SPACE FOR WHAT MATTERS</p>
        <h1>One thing at a time.</h1>
        <p className="subtitle">Focus on the moment. The rest can wait.</p>

        <nav className="mode-selector" aria-label="Timer mode">
          {MODES.map(({ id, label }) => (
            <button
              aria-pressed={timer.mode === id}
              className={timer.mode === id ? 'mode-tab active' : 'mode-tab'}
              key={id}
              onClick={() => timer.switchMode(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </nav>

        <div
          aria-label={`${MODE_LABELS[timer.mode]}: ${formatTime(timer.remainingMs)} remaining`}
          className="timer-dial"
          role="timer"
        >
          <svg aria-hidden="true" className="progress-ring" viewBox="0 0 320 320">
            <circle className="progress-track" cx="160" cy="160" r="142" />
            <circle
              className="progress-value"
              cx="160"
              cy="160"
              r="142"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="timer-readout">
            <span className="timer-mode-label">{MODE_LABELS[timer.mode]}</span>
            <span className="time">{formatTime(timer.remainingMs)}</span>
            <span className="timer-status">
              {timer.isRunning ? 'STAY IN THE FLOW' : 'READY WHEN YOU ARE'}
            </span>
          </div>
        </div>

        <div className="timer-controls">
          <button
            aria-label="Reset timer"
            className="secondary-control"
            onClick={() => timer.reset()}
            type="button"
          >
            Reset
          </button>
          <button
            className="primary-control"
            onClick={timer.isRunning ? timer.pause : startTimer}
            type="button"
          >
            <span aria-hidden="true">{timer.isRunning ? 'Ⅱ' : '▶'}</span>
            {timer.isRunning ? 'Pause' : 'Start focus'}
          </button>
          <button
            aria-label="Skip to next session"
            className="secondary-control"
            onClick={timer.skip}
            type="button"
          >
            Skip
          </button>
        </div>

        <div className="session-summary">
          <span className="session-count" aria-hidden="true">
            {Array.from({ length: settings.longBreakInterval }, (_, index) => (
              <span
                className={
                  index < timer.completedFocusSessions % settings.longBreakInterval
                    ? 'session-dot completed'
                    : 'session-dot'
                }
                key={index}
              />
            ))}
          </span>
          <span>
            {timer.completedFocusSessions} focus
            {timer.completedFocusSessions === 1 ? ' session' : ' sessions'} completed
          </span>
        </div>
      </section>

      <footer className="page-footer">
        <span>Small steps add up.</span>
        <span className="footer-divider" aria-hidden="true">·</span>
        <span>Take a breath between sessions.</span>
      </footer>

      {settingsOpen && (
        <div
          className="modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSettingsOpen(false)
          }}
          role="presentation"
        >
          <section
            aria-labelledby="settings-title"
            aria-modal="true"
            className="settings-modal"
            role="dialog"
          >
            <div className="settings-heading">
              <div>
                <p className="eyebrow">MAKE IT YOURS</p>
                <h2 id="settings-title">Timer settings</h2>
              </div>
              <button
                aria-label="Close settings"
                className="close-button"
                onClick={() => setSettingsOpen(false)}
                type="button"
              >
                ×
              </button>
            </div>

            <div className="settings-section">
              <h3>Session durations</h3>
              {(
                [
                  ['focusMinutes', 'Focus'],
                  ['shortBreakMinutes', 'Short break'],
                  ['longBreakMinutes', 'Long break'],
                ] as const
              ).map(([key, label]) => (
                <label className="setting-row" htmlFor={key} key={key}>
                  <span>{label}</span>
                  <span className="number-control">
                    <input
                      id={key}
                      max="120"
                      min="1"
                      onChange={(event) => updateDuration(key, event.target.value)}
                      type="number"
                      value={draftSettings[key]}
                    />
                    <span>min</span>
                  </span>
                </label>
              ))}
              <label className="setting-row" htmlFor="longBreakInterval">
                <span>Long break after</span>
                <span className="number-control">
                  <input
                    id="longBreakInterval"
                    max="12"
                    min="2"
                    onChange={(event) =>
                      setDraftSettings((current) => ({
                        ...current,
                        longBreakInterval: Math.min(
                          12,
                          Math.max(2, Number(event.target.value) || 2),
                        ),
                      }))
                    }
                    type="number"
                    value={draftSettings.longBreakInterval}
                  />
                  <span>sessions</span>
                </span>
              </label>
            </div>

            <div className="settings-section">
              <h3>Preferences</h3>
              <label className="setting-row" htmlFor="autoStartBreaks">
                <span>Auto-start breaks</span>
                <input
                  checked={draftSettings.autoStartBreaks}
                  id="autoStartBreaks"
                  onChange={(event) =>
                    setDraftSettings((current) => ({
                      ...current,
                      autoStartBreaks: event.target.checked,
                    }))
                  }
                  type="checkbox"
                />
              </label>
              <label className="setting-row" htmlFor="autoStartFocus">
                <span>Auto-start focus sessions</span>
                <input
                  checked={draftSettings.autoStartFocus}
                  id="autoStartFocus"
                  onChange={(event) =>
                    setDraftSettings((current) => ({
                      ...current,
                      autoStartFocus: event.target.checked,
                    }))
                  }
                  type="checkbox"
                />
              </label>
              <label className="setting-row" htmlFor="soundEnabled">
                <span>Completion sound</span>
                <input
                  checked={draftSettings.soundEnabled}
                  id="soundEnabled"
                  onChange={(event) =>
                    setDraftSettings((current) => ({
                      ...current,
                      soundEnabled: event.target.checked,
                    }))
                  }
                  type="checkbox"
                />
              </label>
            </div>

            <div className="settings-actions">
              <button
                className="secondary-control"
                onClick={() => setSettingsOpen(false)}
                type="button"
              >
                Cancel
              </button>
              <button className="primary-control" onClick={saveSettings} type="button">
                Save settings
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
