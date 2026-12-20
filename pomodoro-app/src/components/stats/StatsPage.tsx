import type { CompletedSession } from '../../types/pomodoro'
import ModeSelector from '../timer/ModeSelector'

interface StatsPageProps {
  sessions: CompletedSession[]
  onSelectTab: (tab: 'focus' | 'stats' | 'settings') => void
  activeTab: 'focus' | 'stats' | 'settings'
}

const chartWidth = 620
const chartHeight = 220
const chartTop = 16
const chartBottom = 174
const chartLeft = 76
const chartRight = 604
const chartPlotHeight = chartBottom - chartTop

function getLocalDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  if (hours === 0) return `${minutes}m`
  if (remainingMinutes === 0) return `${hours}h`
  return `${hours}h ${remainingMinutes}m`
}

function StatsPage({
  sessions,
  onSelectTab,
  activeTab,
}: StatsPageProps) {
  const today = new Date()
  const todayKey = getLocalDateKey(today)
  const todaySessions = sessions.filter(
    (session) => getLocalDateKey(new Date(session.completedAt)) === todayKey,
  )
  const focusMinutesToday = todaySessions
    .filter((session) => session.title === 'Session')
    .reduce((total, session) => total + session.durationMinutes, 0)
  const breakMinutesToday = todaySessions
    .filter((session) => session.title !== 'Session')
    .reduce((total, session) => total + session.durationMinutes, 0)

  const focusMinutesByDate = new Map<string, number>()
  sessions.forEach((session) => {
    if (session.title !== 'Session') return

    const dateKey = getLocalDateKey(new Date(session.completedAt))
    focusMinutesByDate.set(
      dateKey,
      (focusMinutesByDate.get(dateKey) ?? 0) + session.durationMinutes,
    )
  })

  const chartDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() - (6 - index))
    const dateKey = getLocalDateKey(date)

    return {
      dateKey,
      label: new Intl.DateTimeFormat(undefined, { weekday: 'short' }).format(date),
      focusMinutes: focusMinutesByDate.get(dateKey) ?? 0,
      isToday: dateKey === todayKey,
    }
  })
  const maximumFocusMinutes = Math.max(
    0,
    ...chartDays.map((day) => day.focusMinutes),
  )
  const scaleMaximum = Math.max(30, Math.ceil(maximumFocusMinutes / 30) * 30)
  const newestFirst = [...sessions].sort(
    (a, b) =>
      new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime(),
  )
  const slotWidth = (chartRight - chartLeft) / chartDays.length

  return (
    <section className='timer-card stats-page' aria-label='Statistics'>
      <h1 className='stats-today-heading'>Today</h1>

      <div className='stats-totals'>
        <article className='stats-total-card'>
          <span className='stats-total-label'>Total hours</span>
          <strong>{formatDuration(focusMinutesToday)}</strong>
        </article>
        <article className='stats-total-card'>
          <span className='stats-total-label'>Total break</span>
          <strong>{formatDuration(breakMinutesToday)}</strong>
        </article>
      </div>

      <section className='stats-chart-card' aria-label='Focus duration by day'>
        <svg
          className='stats-chart'
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          role='img'
          aria-label='Focus duration over the last seven days'
        >
          {[1, 0.5, 0].map((fraction) => {
            const y = chartBottom - fraction * chartPlotHeight
            const duration = scaleMaximum * fraction

            return (
              <g key={fraction}>
                <line
                  className='stats-chart-grid'
                  x1={chartLeft}
                  x2={chartRight}
                  y1={y}
                  y2={y}
                />
                <text
                  className='stats-chart-duration'
                  x={chartLeft - 10}
                  y={y + 4}
                  textAnchor='end'
                >
                  {formatDuration(duration)}
                </text>
              </g>
            )
          })}

          {chartDays.map((day, index) => {
            const centerX = chartLeft + slotWidth * (index + 0.5)
            const barHeight =
              (day.focusMinutes / scaleMaximum) * chartPlotHeight

            return (
              <g key={day.dateKey}>
                {barHeight > 0 && (
                  <rect
                    className={`stats-chart-bar${day.isToday ? ' today' : ''}`}
                    x={centerX - 15}
                    y={chartBottom - barHeight}
                    width='30'
                    height={barHeight}
                    rx='6'
                  />
                )}
                <text
                  className='stats-chart-day'
                  x={centerX}
                  y={chartBottom + 24}
                  textAnchor='middle'
                >
                  {day.label}
                </text>
              </g>
            )
          })}
        </svg>
      </section>

      <section className='session-history-card' aria-label='Completed sessions'>
        {newestFirst.length > 0 ? (
          <ol className='session-history'>
            {newestFirst.map((session) => (
              <li className='session-entry' key={session.id}>
                <div className='session-entry-details'>
                  <span className='session-title'>{session.title}</span>
                  <time className='session-time' dateTime={session.completedAt}>
                    {new Date(session.completedAt).toLocaleString()}
                  </time>
                </div>
                <span className='session-duration'>
                  {formatDuration(session.durationMinutes)}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className='stats-empty'>No sessions yet</p>
        )}
      </section>

      <ModeSelector activeTab={activeTab} onSelectTab={onSelectTab} />
    </section>
  )
}

export default StatsPage
