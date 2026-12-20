import type { TimerMode } from '../../types/pomodoro'

const MODES: { id: TimerMode; label: string }[] = [
  { id: 'focus', label: 'Focus' },
  { id: 'shortBreak', label: 'Short break' },
  { id: 'longBreak', label: 'Long break' },
]

interface ModeSelectorProps {
  mode: TimerMode
  onSelectMode: (mode: TimerMode) => void
}

function ModeSelector({ mode, onSelectMode }: ModeSelectorProps) {
  const modeIndex = MODES.findIndex(({ id }) => id === mode)

  return (
    <nav className="mode-selector" aria-label="Timer mode">
      <span
        aria-hidden="true"
        className="mode-indicator"
        style={{
          transform: `translateX(calc(${modeIndex * 100}% + ${modeIndex * 4}px))`,
        }}
      >
        <span className="mode-indicator-shape" key={mode} />
      </span>
      {MODES.map(({ id, label }) => (
        <button
          aria-pressed={mode === id}
          className={mode === id ? 'mode-tab active' : 'mode-tab'}
          key={id}
          onClick={() => onSelectMode(id)}
          type="button"
        >
          {label}
        </button>
      ))}
    </nav>
  )
}

export default ModeSelector
