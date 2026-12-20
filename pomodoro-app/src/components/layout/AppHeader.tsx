import logo from "../../assets/focaltime-logo.svg"

function AppHeader() {
  return (
    <header className="topbar">
      <a aria-label="FocalTime home" className="brand" href="/">
        <img alt="" className="brand-logo" src={logo} />
      </a>
    </header>
  )
}

export default AppHeader
