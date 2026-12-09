import { useEffect, useState } from 'react'
import { STAGES } from '../data/stages.js'
import '../styles/Navbar.css'

export function Navbar({ activeStage, onSelectStage }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 900px)')

    if (menuOpen && mobileQuery.matches) {
      document.documentElement.classList.add('mobile-menu-open')
      document.body.classList.add('mobile-menu-open')
    } else {
      document.documentElement.classList.remove('mobile-menu-open')
      document.body.classList.remove('mobile-menu-open')
    }

    const handleViewportChange = (e) => {
      if (!e.matches) {
        document.documentElement.classList.remove('mobile-menu-open')
        document.body.classList.remove('mobile-menu-open')
        setMenuOpen(false)
      }
    }
    mobileQuery.addEventListener?.('change', handleViewportChange)

    if (!menuOpen) {
      return () => {
        document.documentElement.classList.remove('mobile-menu-open')
        document.body.classList.remove('mobile-menu-open')
        mobileQuery.removeEventListener?.('change', handleViewportChange)
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.documentElement.classList.remove('mobile-menu-open')
      document.body.classList.remove('mobile-menu-open')
      mobileQuery.removeEventListener?.('change', handleViewportChange)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const handleStageClick = (stageIndex) => {
    document.documentElement.classList.remove('mobile-menu-open')
    document.body.classList.remove('mobile-menu-open')
    setMenuOpen(false)
    onSelectStage(stageIndex)
  }

  return (
    <header
      className={`navbar-container ${menuOpen ? 'menu-open' : ''}`}
      aria-label="Main Portfolio Navigation"
    >
      <nav className="navbar-content">
        {/* Brand Logo */}
        <button
          className="brand-logo"
          onClick={() => handleStageClick(0)}
          aria-label="Go to Intro"
          tabIndex={menuOpen ? -1 : 0}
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

      {/* Mobile 50% Blurred Glassy Backdrop + 50% Right-Side Drawer Menu */}
      <div
        className={`mobile-menu-backdrop ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <div
        className={`mobile-dropdown-menu ${menuOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal={menuOpen || undefined}
        aria-hidden={!menuOpen}
        aria-label="Navigation menu"
      >
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-title">Menu</span>
        </div>
        <div className="mobile-drawer-divider" aria-hidden="true" />

        <div className="mobile-stages-grid">
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              tabIndex={menuOpen ? 0 : -1}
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
    </header>
  )
}

