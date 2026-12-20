import type { TimerMode } from '../../types/pomodoro'
import ModeSelector from './ModeSelector'
import SessionSummary from './SessionSummary'
import TimerControls from './TimerControls'
import TimerDisplay from './TimerDisplay'

interface TimerPanelProps {
  mode: TimerMode
  modeLabel: string
  remainingMs: number
  progress: number
  isRunning: boolean
  completedFocusSessions: number
  longBreakInterval: number
  onSelectMode: (mode: TimerMode) => void
  onReset: () => void
  onToggle: () => void
  onSkip: () => void
}

function TimerPanel({
  mode,
  modeLabel,
  remainingMs,
  progress,
  isRunning,
  completedFocusSessions,
  longBreakInterval,
  onSelectMode,
  onReset,
  onToggle,
  onSkip,
}: TimerPanelProps) {
  return (
    <section className="timer-card" aria-label="Pomodoro timer">
      <p className="eyebrow">MAKE SPACE FOR WHAT MATTERS</p>
      <h1>One thing at a time.</h1>
      <p className="subtitle">Focus on the moment. The rest can wait.</p>

      <ModeSelector mode={mode} onSelectMode={onSelectMode} />
      <TimerDisplay
        isRunning={isRunning}
        modeLabel={modeLabel}
        progress={progress}
        remainingMs={remainingMs}
      />
      <TimerControls
        isRunning={isRunning}
        onReset={onReset}
        onSkip={onSkip}
        onToggle={onToggle}
      />
      <SessionSummary
        completedFocusSessions={completedFocusSessions}
        longBreakInterval={longBreakInterval}
      />
    </section>
  )
}

export default TimerPanel
