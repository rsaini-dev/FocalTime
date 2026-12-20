import { Pause, Play, RotateCcw } from 'lucide-react'

interface TimerControlsProps {
  isRunning: boolean
  onReset: () => void
  onToggle: () => void
}

function TimerControls({ isRunning, onReset, onToggle }: TimerControlsProps) {
  return (
    <div className="timer-controls">
      <button
        aria-label="Reset timer"
        className="timer-reset"
        onClick={onReset}
        type="button"
      >
        <RotateCcw aria-hidden="true" size={22} />
      </button>
      <button
        aria-label={isRunning ? 'Pause timer' : 'Start focus timer'}
        className="timer-toggle"
        onClick={onToggle}
        type="button"
      >
        {isRunning ? (
          <Pause aria-hidden="true" size={32} />
        ) : (
          <Play aria-hidden="true" size={32} />
        )}
      </button>
    </div>
  )
}

export default TimerControls
