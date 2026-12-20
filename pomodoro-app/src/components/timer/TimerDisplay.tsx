import restingIllustration from '../../assets/resting.svg'
import workingIllustration from '../../assets/working.svg'
import type { TimerMode } from '../../types/pomodoro'
import { formatTime } from '../../utils/formatTime'

interface TimerDisplayProps {
  mode: TimerMode
  modeLabel: string
  remainingMs: number
  progress: number
  isRunning: boolean
}

function TimerDisplay({
  mode,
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
        <img
          alt={mode === 'focus' ? 'Dolphin working at a laptop' : 'Dolphin resting'}
          className="timer-illustration"
          src={mode === 'focus' ? workingIllustration : restingIllustration}
        />
        <span aria-hidden="true" className="time">
          {[...time].map((character, index) =>
            character === ':' ? (
              <span className="time-separator" key={`separator-${index}`}>
                {character}
              </span>
            ) : (
              <span className="time-digit-window" key={index}>
                <span className="time-digit" key={character}>
                  {character}
                </span>
              </span>
            ),
          )}
        </span>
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
