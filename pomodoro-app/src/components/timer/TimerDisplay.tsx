import { formatTime } from '../../utils/formatTime'

interface TimerDisplayProps {
  modeLabel: string
  remainingMs: number
  progress: number
  isRunning: boolean
}

function TimerDisplay({
  modeLabel,
  remainingMs,
  progress,
  isRunning,
}: TimerDisplayProps) {
  const time = formatTime(remainingMs)
  const remainingProgress = Math.max(0, Math.min(1, 1 - progress))

  return (
    <div
      aria-label={`${modeLabel}: ${time} remaining`}
      className="timer-display"
      role="timer"
    >
      <div className="timer-readout">
        <span className="timer-mode-label">{modeLabel}</span>
        <span className="time">{time}</span>
        <div
          aria-label="Time remaining"
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={Math.round(remainingProgress * 100)}
          aria-valuetext={time}
          className="remaining-track"
          role="progressbar"
        >
          <div
            className="remaining-fill"
            style={{ transform: `scaleX(${remainingProgress})` }}
          />
        </div>
        <span className="timer-status">
          {isRunning ? 'STAY IN THE FLOW' : 'READY WHEN YOU ARE'}
        </span>
      </div>
    </div>
  )
}

export default TimerDisplay
