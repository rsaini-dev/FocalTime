import type { AppTab } from '../timer/ModeSelector'
import ModeSelector from '../timer/ModeSelector'

interface StatsPageProps {
  activeTab: AppTab
  completedFocusSessions: number
  onSelectTab: (tab: AppTab) => void
}

function StatsPage({
  activeTab,
  completedFocusSessions,
  onSelectTab,
}: StatsPageProps) {
  return (
    <section className="timer-card stats-page" aria-label="Progress and session history">
      <p className="eyebrow">YOUR PROGRESS</p>
      <h1>Session history</h1>
      <p className="subtitle">Your completed focus sessions will be collected here.</p>

      <div className="stats-summary">
        <strong>{completedFocusSessions}</strong>
        <span>
          focus session{completedFocusSessions === 1 ? '' : 's'} completed this session
        </span>
      </div>
      <p className="stats-placeholder">
        Full session history can be added here later.
      </p>

      <ModeSelector activeTab={activeTab} onSelectTab={onSelectTab} />
    </section>
  )
}

export default StatsPage
