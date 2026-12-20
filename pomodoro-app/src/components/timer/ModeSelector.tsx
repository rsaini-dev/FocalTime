import { ChartNoAxesColumn, Settings, Timer } from 'lucide-react'

export type AppTab = 'focus' | 'stats' | 'settings'

const TABS = [
  { id: 'focus', label: 'Focus', Icon: Timer },
  { id: 'stats', label: 'Stats', Icon: ChartNoAxesColumn },
  { id: 'settings', label: 'Settings', Icon: Settings },
] as const

interface ModeSelectorProps {
  activeTab: AppTab
  onSelectTab: (tab: AppTab) => void
}

function ModeSelector({ activeTab, onSelectTab }: ModeSelectorProps) {
  const activeIndex = TABS.findIndex(({ id }) => id === activeTab)

  return (
    <nav className="mode-selector" aria-label="Main navigation">
      <span
        aria-hidden="true"
        className="mode-indicator"
        style={{
          transform: `translateX(calc(${activeIndex * 100}% + ${activeIndex * 4}px))`,
        }}
      >
        <span className="mode-indicator-shape" key={activeTab} />
      </span>
      {TABS.map(({ id, label, Icon }) => (
        <button
          aria-current={activeTab === id ? 'page' : undefined}
          className={activeTab === id ? 'mode-tab active' : 'mode-tab'}
          key={id}
          onClick={() => onSelectTab(id)}
          type="button"
        >
          <Icon aria-hidden="true" size={16} strokeWidth={2} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

export default ModeSelector
