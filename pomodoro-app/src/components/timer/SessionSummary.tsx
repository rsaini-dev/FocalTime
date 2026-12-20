interface SessionSummaryProps {
  completedFocusSessions: number
  longBreakInterval: number
}

function SessionSummary({
  completedFocusSessions,
  longBreakInterval,
}: SessionSummaryProps) {
  return (
    <div className="session-summary">
      <span className="session-count" aria-hidden="true">
        {Array.from({ length: longBreakInterval }, (_, index) => (
          <span
            className={
              index < completedFocusSessions % longBreakInterval
                ? 'session-dot completed'
                : 'session-dot'
            }
            key={index}
          />
        ))}
      </span>
      <span>
        {completedFocusSessions} focus
        {completedFocusSessions === 1 ? ' session' : ' sessions'} completed
      </span>
    </div>
  )
}

export default SessionSummary
