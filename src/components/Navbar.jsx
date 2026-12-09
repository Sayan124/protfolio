import { useEffect, useState } from 'react'
import { STAGES } from '../data/stages.js'
import '../styles/Navbar.css'

export function Navbar({ activeStage, onSelectStage }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleStageClick = (stageIndex) => {
    onSelectStage(stageIndex)
    setMenuOpen(false)
  }

  return (
    <header className="navbar-container" aria-label="Main Portfolio Navigation">
      <nav className="navbar-content">
        {/* Brand Logo */}
        <button
          className="brand-logo"
          onClick={() => handleStageClick(0)}
          aria-label="Go to Intro"
        >
          S<span>N</span>
        </button>

        {/* Right side navigation items + 2-line menu toggle */}
        <div className="navbar-right">
          {/* Desktop Nav Links */}
          <div className="nav-stages-list" role="tablist">
            {STAGES.map((stage) => (
              <button
                key={stage.id}
                role="tab"
                aria-selected={activeStage === stage.index}
                className={`stage-link ${activeStage === stage.index ? 'active' : ''}`}
                onClick={() => handleStageClick(stage.index)}
              >
                <span className="stage-name">{stage.label}</span>
              </button>
            ))}
          </div>

          {/* Minimalist 2-line menu toggle */}
          <button
            className={`menu-toggle-lines ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className="menu-line line-long" />
            <span className="menu-line line-short" />
          </button>
        </div>
      </nav>

      {/* Mobile 60% Blurred Glassy Backdrop + 40% Right-Side Drawer Menu */}
      {menuOpen && (
        <>
          <div
            className="mobile-menu-backdrop"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="mobile-dropdown-menu" role="dialog" aria-label="Navigation menu">
            <div className="mobile-drawer-header">
              <span className="mobile-drawer-title">Menu</span>
            </div>
            <div className="mobile-drawer-divider" aria-hidden="true" />

            <div className="mobile-stages-grid">
              {STAGES.map((stage) => (
                <button
                  key={stage.id}
                  className={`mobile-stage-btn ${activeStage === stage.index ? 'active' : ''}`}
                  onClick={() => handleStageClick(stage.index)}
                >
                  <span className="mobile-stage-text">
                    <span className="mobile-stage-num">
                      {String(stage.index + 1).padStart(2, '0')}
                    </span>
                    <span className="mobile-stage-label">{stage.label}</span>
                  </span>
                  {activeStage === stage.index && <span className="mobile-active-dot" />}
                </button>
              ))}
            </div>

            <div className="mobile-drawer-footer">
              <span>Sayan Nandi</span>
            </div>
          </div>
        </>
      )}
    </header>
  )
}

