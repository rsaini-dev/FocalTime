import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'

interface TimerControlsProps {
  isRunning: boolean
  onReset: () => void
  onToggle: () => void
  onSkip: () => void
}

function TimerControls({
  isRunning,
  onReset,
  onToggle,
  onSkip,
}: TimerControlsProps) {
  return (
    <div className="timer-controls">
      <button
        aria-label="Reset timer"
        className="secondary-control"
        onClick={onReset}
        type="button"
      >
        <RotateCcw aria-hidden="true" size={18} />
      </button>
      <button
        aria-label={isRunning ? 'Pause timer' : 'Start focus timer'}
        className="primary-control"
        onClick={onToggle}
        type="button"
      >
        {isRunning ? (
          <Pause aria-hidden="true" size={18} />
        ) : (
          <Play aria-hidden="true" size={18} />
        )}
      </button>
      <button
        aria-label="Skip to next session"
        className="secondary-control"
        onClick={onSkip}
        type="button"
      >
        <SkipForward aria-hidden="true" size={18} />
      </button>
    </div>
  )
}

export default TimerControls
