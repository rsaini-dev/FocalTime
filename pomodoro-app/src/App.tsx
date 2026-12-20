import { useCallback, useState } from 'react'
import './App.css'
import AppHeader from './components/layout/AppHeader'
import PageFooter from './components/layout/PageFooter'
import SettingsModal from './components/settings/SettingsModal'
import StatsPage from './components/stats/StatsPage'
import type { AppTab } from './components/timer/ModeSelector'
import TimerPanel from './components/timer/TimerPanel'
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
  const [activeView, setActiveView] = useState<'focus' | 'stats'>('focus')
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

  const selectTab = (tab: AppTab) => {
    if (tab === 'settings') {
      setSettingsOpen(true)
      return
    }

    setActiveView(tab)
  }

  const saveSettings = (draftSettings: PomodoroSettings) => {
    const durationsChanged =
      settings.focusMinutes !== draftSettings.focusMinutes ||
      settings.shortBreakMinutes !== draftSettings.shortBreakMinutes ||
      settings.longBreakMinutes !== draftSettings.longBreakMinutes

    setSettings(draftSettings)
    if (durationsChanged) timer.reset(draftSettings)
    setSettingsOpen(false)
  }

  const startTimer = () => {
    void requestNotificationPermission()
    timer.start()
  }

  return (
    <main
      className={`app-shell mode-${timer.mode} theme-${settings.theme === 'dark' ? 'dark' : 'light'}`}
    >
      <AppHeader />
      {activeView === 'focus' ? (
        <TimerPanel
          activeTab={settingsOpen ? 'settings' : activeView}
          completedFocusSessions={timer.completedFocusSessions}
          isRunning={timer.isRunning}
          longBreakInterval={settings.longBreakInterval}
          mode={timer.mode}
          modeLabel={MODE_LABELS[timer.mode]}
          onReset={() => timer.reset()}
          onSelectTab={selectTab}
          onToggle={timer.isRunning ? timer.pause : startTimer}
          progress={timer.progress}
          remainingMs={timer.remainingMs}
        />
      ) : (
        <StatsPage
          activeTab={settingsOpen ? 'settings' : activeView}
          completedFocusSessions={timer.completedFocusSessions}
          onSelectTab={selectTab}
        />
      )}
      <PageFooter />

      {settingsOpen && (
        <SettingsModal
          onClose={() => setSettingsOpen(false)}
          onSave={saveSettings}
          settings={settings}
        />
      )}
    </main>
  )
}

export default App
