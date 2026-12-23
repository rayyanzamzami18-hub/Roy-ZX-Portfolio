
const dataPoints = [
  { label: 'CORE ID', value: 'RZX-001' },
  { label: 'STATUS', value: 'ACTIVE' },
  { label: 'MODE', value: 'DEVELOPMENT' },
]

const particles = [
  { className: 'holo-particle particle-1' },
  { className: 'holo-particle particle-2' },
  { className: 'holo-particle particle-3' },
  { className: 'holo-particle particle-4' },
  { className: 'holo-particle particle-5' },
  { className: 'holo-particle particle-6' },
  { className: 'holo-particle particle-7' },
  { className: 'holo-particle particle-8' },
]

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-background" />
      <div className="hero-particles" />
      <div className="hero-ambient ambient-left" />
      <div className="hero-ambient ambient-right" />

      <div className="hero-content">
        {/* LEFT: INTRODUCTION */}
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            <span>IDENTITY VERIFIED</span>
            <span className="eyebrow-code">RZX / 001</span>
          </div>

          <p className="hero-greeting">HELLO, WORLD.</p>

          <h1 className="hero-title">
            I'M ROY
            <span>
              ZX<span className="title-dot">.</span>
            </span>
          </h1>

          <div className="hero-role">
            <span className="role-bracket">[</span>
            ASPIRING FRONT-END DEVELOPER
            <span className="role-bracket">]</span>
          </div>

          <p className="hero-description">
            Saya sedang membangun perjalanan di dunia teknologi,
            mengubah ide menjadi pengalaman digital melalui
            <span> code, creativity, and continuous learning.</span>
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              <span>EXPLORE PROJECTS</span>
              <span className="button-arrow">↗</span>
            </a>

            <a href="#about" className="button-secondary">
              ABOUT ME
              <span>＋</span>
            </a>
          </div>

          <div className="hero-bottom-info">
            <div>
              <span className="info-label">CURRENT FOCUS</span>
              <strong>FRONT-END DEVELOPMENT</strong>
            </div>

            <div>
              <span className="info-label">LOCATION</span>
              <strong>DIGITAL SPACE / EARTH</strong>
            </div>
          </div>
        </div>

        {/* RIGHT: 3D HOLOGRAPHIC CORE */}
        <div className="hero-visual">
          <div className="visual-corner corner-top-left" />
          <div className="visual-corner corner-bottom-right" />

          <div className="visual-top-label">
            <span>RZX / HOLOGRAPHIC CORE</span>

            <span className="live-indicator">
              <i />
              VISUAL SIMULATION
            </span>
          </div>

          <div className="visual-stage">
            <div className="visual-grid" />
            <div className="visual-vignette" />

            <div className="coordinate coordinate-top">
              X: 081.24
            </div>

            <div className="coordinate coordinate-bottom">
              Y: 029.86
            </div>

            {/* HOLOGRAPHIC CORE */}
            <div className="holo-scene">
              <div className="holo-depth-glow" />

              <div className="holo-system">
                {/* OUTER ORBITS */}
                <div className="holo-orbit orbit-outer">
                  <span className="orbit-satellite satellite-one" />
                  <span className="orbit-satellite satellite-two" />
                </div>

                <div className="holo-orbit orbit-middle">
                  <span className="orbit-satellite satellite-three" />
                </div>

                <div className="holo-orbit orbit-inner" />

                {/* 3D GEOMETRIC STRUCTURE */}
                <div className="holo-structure">
                  <div className="holo-hex hex-back" />
                  <div className="holo-hex hex-middle" />
                  <div className="holo-hex hex-front" />

                  <div className="holo-energy-ring energy-ring-one" />
                  <div className="holo-energy-ring energy-ring-two" />

                  <div className="holo-core-body">
                    <div className="holo-core-glass">
                      <span className="core-symbol">RZX</span>
                      <span className="core-subtitle">SYSTEM CORE</span>
                      <span className="core-divider" />
                      <span className="core-id">001 / ACTIVE</span>
                    </div>
                  </div>

                  <div className="holo-core-light" />
                </div>

                {/* PARTICLES */}
                {particles.map((particle) => (
                  <span
                    key={particle.className}
                    className={particle.className}
                  />
                ))}

                {/* SCANNING EFFECT */}
                <div className="holo-scan-beam" />
              </div>
            </div>

            {/* SIDE INFORMATION */}
            <div className="visual-side-data side-data-left">
              <span>SYS.01</span>
              <strong>98.4%</strong>
              <small>SYNC LEVEL</small>
            </div>

            <div className="visual-side-data side-data-right">
              <span>SYS.02</span>
              <strong>ONLINE</strong>
              <small>INTERFACE</small>
            </div>

            <div className="visual-cross cross-one">+</div>
            <div className="visual-cross cross-two">+</div>
            <div className="visual-cross cross-three">+</div>

            <div className="visual-axis axis-horizontal" />
            <div className="visual-axis axis-vertical" />
          </div>

          <div className="visual-data-footer">
            {dataPoints.map((item) => (
              <div className="visual-data-item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-footer">
        <span>
          SCROLL TO EXPLORE <span className="scroll-arrow">↓</span>
        </span>

        <span>DESIGNED & DEVELOPED BY ROY ZX</span>

        <span>© 2026 / RZX INTERFACE</span>
      </div>
    </section>
  )
}

export default Hero
