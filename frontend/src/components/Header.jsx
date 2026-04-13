import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-logo">
          <div className="logo-icon-wrap">
            <span className="logo-icon">⚡</span>
          </div>
          <div className="logo-text">
            <h1 className="logo-title">CPU Scheduler</h1>
            <span className="logo-sub">Energy-Efficient Simulation Dashboard</span>
          </div>
        </div>

        <div className="header-right">
          <div className="algo-pills">
            <span className="pill pill-cyan">DVFS</span>
            <span className="pill pill-purple">SRTF</span>
            <span className="pill pill-orange">Round Robin</span>
          </div>
          <div className="live-badge">
            <span className="live-dot" />
            Live
          </div>
        </div>
      </div>
    </header>
  )
}
