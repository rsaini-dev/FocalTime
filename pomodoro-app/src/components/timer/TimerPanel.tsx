import type { AppTab } from './ModeSelector'
import type { TimerMode } from '../../types/pomodoro'
import ModeSelector from './ModeSelector'
import SessionSummary from './SessionSummary'
import TimerControls from './TimerControls'
import TimerDisplay from './TimerDisplay'

interface TimerPanelProps {
  activeTab: AppTab
  mode: TimerMode
  modeLabel: string
  remainingMs: number
  progress: number
  isRunning: boolean
  completedFocusSessions: number
  longBreakInterval: number
  onSelectTab: (tab: AppTab) => void
  onReset: () => void
  onToggle: () => void
}

function TimerPanel({
  activeTab,
  mode,
  modeLabel,
  remainingMs,
  progress,
  isRunning,
  completedFocusSessions,
  longBreakInterval,
  onSelectTab,
  onReset,
  onToggle,
}: TimerPanelProps) {
  return (
    <section className="timer-card" aria-label="Pomodoro timer">

      <TimerDisplay
        isRunning={isRunning}
        mode={mode}
        modeLabel={modeLabel}
        progress={progress}
        remainingMs={remainingMs}
      />
      <TimerControls
        isRunning={isRunning}
        onReset={onReset}
        onToggle={onToggle}
      />
      <SessionSummary
        completedFocusSessions={completedFocusSessions}
        longBreakInterval={longBreakInterval}
      />
      <ModeSelector activeTab={activeTab} onSelectTab={onSelectTab} />
    </section>
  )
}

export default TimerPanel
