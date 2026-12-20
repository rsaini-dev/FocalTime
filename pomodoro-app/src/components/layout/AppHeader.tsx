import logo from '../../assets/focaltime_logo.svg'

interface AppHeaderProps {
  onOpenSettings: () => void
}

function AppHeader({ onOpenSettings }: AppHeaderProps) {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Pomodoro home">
        <img className="brand-logo" src={logo} alt="Pomodoro" />
      </a>
      <button
        className="settings-button"
        onClick={onOpenSettings}
        type="button"
      >
        <span aria-hidden="true">⚙</span>
        Settings
      </button>
    </header>
  )
}

export default AppHeader
