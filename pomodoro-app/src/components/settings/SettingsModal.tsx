import { useState } from 'react'
import { COLOR_THEMES, getColorTheme } from '../../constants/colorThemes'
import type { PomodoroSettings } from '../../types/pomodoro'

interface SettingsModalProps {
  settings: PomodoroSettings
  onClose: () => void
  onSave: (settings: PomodoroSettings) => void
}

function SettingsModal({ settings, onClose, onSave }: SettingsModalProps) {
  const [activeSection, setActiveSection] = useState<'timer' | 'app'>('timer')
  const [draftSettings, setDraftSettings] = useState<PomodoroSettings>(() => ({
    ...settings,
    theme: getColorTheme(settings.theme).id,
  }))

  const updateDuration = (
    key: 'focusMinutes' | 'shortBreakMinutes' | 'longBreakMinutes',
    value: string,
  ) => {
    const minutes = Math.min(120, Math.max(1, Number(value) || 1))
    setDraftSettings((current) => ({ ...current, [key]: minutes }))
  }

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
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
            <h2 id="settings-title">Settings</h2>
          </div>
          <button
            aria-label="Close settings"
            className="close-button"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <div
          aria-label="Settings section"
          className="settings-tabs"
          role="group"
        >
          <span
            aria-hidden="true"
            className={`settings-tab-indicator ${activeSection}`}
          />
          <button
            aria-pressed={activeSection === 'timer'}
            className={
              activeSection === 'timer' ? 'settings-tab active' : 'settings-tab'
            }
            onClick={() => setActiveSection('timer')}
            type="button"
          >
            Timer
          </button>
          <button
            aria-pressed={activeSection === 'app'}
            className={
              activeSection === 'app' ? 'settings-tab active' : 'settings-tab'
            }
            onClick={() => setActiveSection('app')}
            type="button"
          >
            App
          </button>
        </div>

        {activeSection === 'timer' && (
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
                    onChange={(event) =>
                      updateDuration(key, event.target.value)
                    }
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
        )}

        {activeSection === 'app' && (
          <div className="settings-section">
            <h3>App settings</h3>
            <div className="theme-setting">
              <span className="theme-setting-label">Theme</span>
              <div
                aria-label="Color theme"
                className="theme-options"
                role="radiogroup"
              >
                {COLOR_THEMES.map(({ id, label, swatch }) => (
                  <button
                    aria-checked={draftSettings.theme === id}
                    aria-label={`${label} theme`}
                    className={
                      draftSettings.theme === id
                        ? 'theme-choice active'
                        : 'theme-choice'
                    }
                    key={id}
                    onClick={() =>
                      setDraftSettings((current) => ({
                        ...current,
                        theme: id,
                      }))
                    }
                    role="radio"
                    type="button"
                  >
                    <span
                      aria-hidden="true"
                      className="theme-swatch"
                      style={{ backgroundColor: swatch }}
                    />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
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
        )}

        <div className="settings-actions">
          <button
            className="secondary-control"
            onClick={onClose}
            type="button"
          >
            Cancel
          </button>
          <button
            className="primary-control"
            onClick={() => onSave(draftSettings)}
            type="button"
          >
            Save
          </button>
        </div>
      </section>
    </div>
  )
}

export default SettingsModal