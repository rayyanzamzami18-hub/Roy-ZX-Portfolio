
import { useCallback, useEffect, useRef, useState } from 'react'

const bootMessages = [
  'POWERING RZX CORE...',
  'ESTABLISHING NEURAL LINK...',
  'CALIBRATING NAVIGATION SYSTEM...',
  'DIGITAL INTERFACE SYNCHRONIZED.',
]

function TerminalIntro({ onComplete }) {
  const [scene, setScene] = useState('boot')
  const [progress, setProgress] = useState(0)
  const [visibleMessages, setVisibleMessages] = useState(0)

  const completedRef = useRef(false)

  const finishIntro = useCallback(() => {
    if (completedRef.current) return

    completedRef.current = true
    onComplete()
  }, [onComplete])

  useEffect(() => {
  const messageTimer = setInterval(() => {
    setVisibleMessages((previous) =>
      Math.min(previous + 1, bootMessages.length)
    )
  }, 650)

  const progressTimer = setInterval(() => {
    setProgress((previous) => Math.min(previous + 1, 100))
  }, 50)

  // Loading selesai pada detik ke-5.
  // Beri jeda 0,5 detik sebelum pesawat muncul.
  const travelTimer = setTimeout(() => {
    setScene('travel')
  }, 5500)

  // Portal mulai terlihat setelah perjalanan dimulai.
  const portalTimer = setTimeout(() => {
    setScene('portal')
  }, 8000)

  // Mulai memasuki portal.
  const revealTimer = setTimeout(() => {
    setScene('reveal')
  }, 9900)

  // Selesaikan intro setelah transisi portal berlangsung.
  const finishTimer = setTimeout(() => {
    finishIntro()
  }, 12400)

  return () => {
    clearInterval(messageTimer)
    clearInterval(progressTimer)
    clearTimeout(travelTimer)
    clearTimeout(portalTimer)
    clearTimeout(revealTimer)
    clearTimeout(finishTimer)
  }
}, [finishIntro])

  return (
    <div className={`rzx-intro scene-${scene}`}>
      {/* SPACE BACKGROUND */}
      <div className="rzx-space-background">
        <div className="rzx-stars stars-far" />
        <div className="rzx-stars stars-middle" />
        <div className="rzx-stars stars-near" />
        <div className="rzx-space-glow" />
        <div className="rzx-space-vignette" />
      </div>

      {/* COCKPIT VIEW */}
      <div className="rzx-cockpit">
        <div className="cockpit-top-frame" />
        <div className="cockpit-left-frame" />
        <div className="cockpit-right-frame" />
        <div className="cockpit-bottom-frame" />

        <div className="cockpit-center-line" />
        <div className="cockpit-crosshair">
          <span />
          <i />
        </div>
      </div>

      {/* PORTAL */}
      <div className="rzx-portal">
        <div className="portal-aura" />
        <div className="portal-ring portal-ring-outer" />
        <div className="portal-ring portal-ring-middle" />
        <div className="portal-ring portal-ring-inner" />
        <div className="portal-core" />
        <div className="portal-flare" />
      </div>

      {/* HUD INTERFACE */}
      <div className="rzx-hud">
        <header className="rzx-hud-header">
          <div className="rzx-hud-brand">
            <div className="rzx-hud-logo">RZX</div>
            <div>
              <strong>ROY ZX</strong>
              <span>PERSONAL DIGITAL SYSTEM</span>
            </div>
          </div>

          <div className="rzx-hud-status">
            <span className="hud-status-dot" />
            SYSTEM {scene === 'reveal' ? 'CONNECTED' : 'ACTIVE'}
          </div>
        </header>

        <div className="rzx-hud-left">
          <span className="hud-label">FLIGHT CONTROL</span>
          <strong>RZX-001</strong>
          <span>DESTINATION</span>
          <strong className="hud-cyan">DIGITAL SPACE</strong>
          <div className="hud-divider" />
          <span>CORE STATUS</span>
          <strong className="hud-cyan">ONLINE</strong>
        </div>

        <div className="rzx-hud-right">
          <span className="hud-label">NAVIGATION DATA</span>
          <div>SYS / 001</div>
          <div>LINK / SECURE</div>
          <div>MODE / TRANSIT</div>
          <div className="hud-divider" />
          <span className="hud-cyan">RZX CORE</span>
        </div>

        {/* SYSTEM AWAKENING */}
        <div className="rzx-boot-content">
          <div className="boot-eyebrow">
            <span />
            INITIALIZING DIGITAL ENVIRONMENT
          </div>

          <h1>
            SYSTEM
            <span>AWAKENING.</span>
          </h1>

          <p className="boot-description">
            Preparing your journey into the digital space.
          </p>

          <div className="boot-messages">
            {bootMessages.slice(0, visibleMessages).map((message, index) => (
              <div className="boot-message" key={message}>
                <span>[0{index + 1}]</span>
                <p>{message}</p>
                <strong>OK</strong>
              </div>
            ))}
          </div>

          <div className="boot-progress">
            <div className="boot-progress-info">
              <span>SYSTEM INITIALIZATION</span>
              <strong>{progress}%</strong>
            </div>

            <div className="boot-progress-track">
              <div
                className="boot-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* BOTTOM HUD */}
        <footer className="rzx-hud-footer">
          <span>RZX_CORE / BUILD 2026</span>
          <span>ESTABLISHING CONNECTION</span>
          <span>SECURE PROTOCOL ACTIVE</span>
        </footer>
      </div>

      {/* PORTAL LIGHT TRANSITION */}
      <div className="rzx-portal-flash" />
      <div className="rzx-portal-warp" />

      {/* SKIP */}
      <button
        className="rzx-skip-button"
        onClick={finishIntro}
        type="button"
      >
        SKIP INTRO <span>↗</span>
      </button>
    </div>
  )
}

export default TerminalIntro
