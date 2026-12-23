
import { useCallback, useEffect, useRef, useState } from 'react'

function TerminalIntro({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  const completedRef = useRef(false)

  const finishIntro = useCallback(() => {
    if (completedRef.current) return

    completedRef.current = true
    onComplete()
  }, [onComplete])

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((previous) => Math.min(previous + 1, 100))
    }, 30)

    const completeProgressTimer = setTimeout(() => {
      setProgress(100)
      clearInterval(progressTimer)
    }, 3000)

    const exitTimer = setTimeout(() => {
      setExiting(true)
    }, 3200)

    const finishTimer = setTimeout(() => {
      finishIntro()
    }, 3900)

    return () => {
      clearInterval(progressTimer)
      clearTimeout(completeProgressTimer)
      clearTimeout(exitTimer)
      clearTimeout(finishTimer)
    }
  }, [finishIntro])

  return (
    <div className={`rzx-intro ${exiting ? 'intro-exiting' : ''}`}>

      <div className="intro-background-grid" />
      <div className="intro-background-glow" />

      <div className="intro-content">

        {/* BRAND */}
        <div className="intro-brand">
          <span className="intro-brand-mark">RZX</span>
          <span>ROY ZX / DIGITAL EXPERIENCE</span>
        </div>

        {/* MAIN TITLE */}
        <div className="intro-main">
          <div className="intro-eyebrow">
            <span className="intro-status-dot" />
            SYSTEM INITIALIZATION
          </div>

          <h1>
            SYSTEM
            <span>AWAKENING<span className="intro-period">.</span></span>
          </h1>

          <p className="intro-description">
            Preparing a new digital experience.
          </p>
        </div>

        {/* PROGRESS */}
        <div className="intro-progress">
          <div className="intro-progress-info">
            <span>INITIALIZING SYSTEM</span>
            <span>{String(progress).padStart(3, '0')}%</span>
          </div>

          <div className="intro-progress-track">
            <div
              className="intro-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* FOOTER */}
        <div className="intro-footer">
          <span>RZX_CORE / BUILD 2026</span>
          <span>DESIGNED & DEVELOPED BY ROY ZX</span>
          <span>EST. 2026</span>
        </div>

      </div>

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
