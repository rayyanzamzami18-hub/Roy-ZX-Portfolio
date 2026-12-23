
const contactChannels = [
  {
    number: '01',
    name: 'GITHUB',
    description: 'Source code & development activity',
    label: 'OPEN GITHUB',
    href: 'https://github.com/rayyanzamzami18-hub',
  },
  {
    number: '02',
    name: 'INSTAGRAM',
    description: 'Connect through social media',
    label: 'OPEN INSTAGRAM',
    href: 'https://www.instagram.com/_royzxz/',
  },
  {
    number: '03',
    name: 'EMAIL',
    description: 'For messages and collaboration',
    label: 'SEND AN EMAIL',
    href: 'mailto:rayyanzamzami18@gmail.com',
    email: true,
  },
]

function Contact() {
  const availableChannels = contactChannels.filter(
    (channel) => channel.href.trim() !== '',
  )

  return (
    <section id="contact" className="contact-section">
      <div className="contact-grid-background" />
      <div className="contact-glow contact-glow-left" />
      <div className="contact-glow contact-glow-right" />

      <div className="contact-container">
        {/* SECTION HEADER */}
        <div className="section-heading">
          <div className="section-eyebrow">
            <span className="section-line" />
            <span>ESTABLISH CONNECTION</span>
            <span className="section-code">RZX / 005</span>
          </div>

          <h2 className="section-title">
            LET'S <span>CONNECT.</span>
          </h2>

          <p className="section-description">
            Have a question, an idea, or just want to say hello?
            My communication channels are listed below.
          </p>
        </div>

        {/* COMMUNICATION TERMINAL */}
        <div className="contact-terminal">
          <div className="contact-terminal-header">
            <div className="contact-terminal-title">
              <span className="contact-terminal-dot" />
              <span>RZX COMMUNICATION TERMINAL</span>
            </div>

            <span className="contact-terminal-id">
              NODE_005 / ONLINE
            </span>
          </div>

          <div className="contact-terminal-body">
            <div className="contact-main-message">
              <span className="contact-small-label">
                INCOMING CONNECTION
              </span>

              <h3>
                Let's build
                <span> something meaningful.</span>
              </h3>

              <p>
                Saya terbuka untuk bertukar ide, berdiskusi tentang
                teknologi, dan menjalin koneksi dengan orang-orang
                yang memiliki semangat untuk terus belajar.
              </p>

              <div className="contact-availability">
                <span className="contact-status-indicator" />
                <span>AVAILABLE FOR CONNECTION</span>
              </div>
            </div>

            {/* HOLOGRAPHIC ATOMIC CORE */}
            <div className="contact-signal">
              <div className="atom-scene">
                {/* BACKGROUND ENERGY */}
                <div className="atom-aura" />
                <div className="atom-grid" />

                {/* ORBIT SYSTEM */}
                <div className="atom-orbit atom-orbit-one">
                  <span className="atom-electron electron-one" />
                </div>

                <div className="atom-orbit atom-orbit-two">
                  <span className="atom-electron electron-two" />
                </div>

                <div className="atom-orbit atom-orbit-three">
                  <span className="atom-electron electron-three" />
                </div>

                {/* CENTRAL ENERGY CORE */}
                <div className="atom-core">
                  <div className="atom-core-inner" />
                </div>

                {/* FLOATING PARTICLES */}
                <span className="atom-particle particle-one" />
                <span className="atom-particle particle-two" />
                <span className="atom-particle particle-three" />
                <span className="atom-particle particle-four" />
              </div>

              <span className="contact-signal-label signal-label-top">
                SIGNAL / 001
              </span>

              <span className="contact-signal-label signal-label-bottom">
                CONNECTION READY
              </span>
            </div>
          </div>

          {/* CONTACT CHANNELS */}
          <div className="contact-channel-header">
            <div>
              <span className="contact-small-label">
                AVAILABLE CHANNELS
              </span>
              <h3>Choose your connection.</h3>
            </div>

            <span className="contact-channel-count">
              03 CHANNELS
            </span>
          </div>

          <div className="contact-channel-list">
            {contactChannels.map((channel) => (
              <div className="contact-channel" key={channel.number}>
                <div className="contact-channel-number">
                  {channel.number}
                </div>

                <div className="contact-channel-info">
                  <strong>{channel.name}</strong>
                  <span>{channel.description}</span>
                </div>

                {channel.href ? (
                  <a
                    className="contact-channel-link"
                    href={channel.href}
                    target={channel.email ? undefined : '_blank'}
                    rel={channel.email ? undefined : 'noreferrer'}
                  >
                    {channel.label}
                    <span>↗</span>
                  </a>
                ) : (
                  <span className="contact-channel-disabled">
                    NOT CONFIGURED
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="contact-terminal-footer">
            <span>ENCRYPTED CONNECTION / RZX</span>
            <span>
              {availableChannels.length.toString().padStart(2, '0')} / 03
              CHANNELS ACTIVE
            </span>
          </div>
        </div>

        {/* FINAL MESSAGE */}
        <div className="contact-bottom">
          <div>
            <span className="contact-small-label">
              END OF TRANSMISSION
            </span>
            <p>Every great journey starts with a connection.</p>
          </div>

          <span className="contact-signature">
            ROY ZX © 2026
          </span>
        </div>
      </div>
    </section>
  )
}

export default Contact
