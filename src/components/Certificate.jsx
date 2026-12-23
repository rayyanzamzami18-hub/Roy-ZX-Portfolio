
import certificateImage from '../assets/certificate.webp'

function Certificate() {
  return (
    <section id="certificates" className="certificate-section">
      <div className="certificate-background-grid" />
      <div className="certificate-glow certificate-glow-left" />
      <div className="certificate-glow certificate-glow-right" />

      <div className="certificate-container">
        {/* SECTION HEADER */}
        <div className="section-heading">
          <div className="section-eyebrow">
            <span className="section-line" />
            <span>PROFESSIONAL ACHIEVEMENTS</span>
            <span className="section-code">RZX / 004</span>
          </div>

          <h2 className="section-title">
            MY <span>CERTIFICATES.</span>
          </h2>

          <p className="section-description">
            A collection of certifications and milestones from my
            learning journey.
          </p>
        </div>

        {/* CERTIFICATE CONTENT */}
        <div className="certificate-content">

          {/* LEFT: CERTIFICATE FRAME */}
          <div className="certificate-visual">
            <div className="certificate-visual-header">
              <span>
                <i className="certificate-live-dot" />
                VERIFIED DOCUMENT
              </span>

              <span>DOCUMENT / 001</span>
            </div>

            <div className="certificate-frame">
              <div className="certificate-frame-glow" />
              <div className="certificate-frame-corner corner-tl" />
              <div className="certificate-frame-corner corner-tr" />
              <div className="certificate-frame-corner corner-bl" />
              <div className="certificate-frame-corner corner-br" />

              <div className="certificate-image-wrapper">
                <img
                  src={certificateImage}
                  alt="Sertifikat Dasar Web Development dari Mahir.Dev Academy"
                  className="certificate-image"
                />

                <div className="certificate-image-overlay">
                  <span>OFFICIAL CREDENTIAL</span>
                </div>
              </div>
            </div>

            <div className="certificate-visual-footer">
              <span>MAHIR.DEV ACADEMY</span>
              <span>RZX_CERT_001</span>
            </div>
          </div>

          {/* RIGHT: CERTIFICATE DETAILS */}
          <div className="certificate-details">
            <div className="certificate-status">
              <span className="certificate-live-dot" />
              CERTIFICATE / 001
            </div>

            <span className="certificate-category">
              MAHIR.DEV ACADEMY
            </span>

            <h3>
              Dasar Web
              <span> Development.</span>
            </h3>

            <p className="certificate-description">
              Sertifikat ini menandakan bahwa saya telah berhasil
              menyelesaikan kursus Dasar Web Development dari
              Mahir.Dev Academy, sebagai bagian dari perjalanan
              saya dalam mempelajari dunia pengembangan website.
            </p>

            <div className="certificate-divider" />

            {/* RECIPIENT */}
            <div className="certificate-recipient">
              <span>ISSUED TO</span>
              <strong>Rayyan Zamzami Kahfi</strong>
            </div>

            {/* INFORMATION */}
            <div className="certificate-information">
              <div className="certificate-info-item">
                <span>ISSUED BY</span>
                <strong>Mahir.Dev Academy</strong>
              </div>

              <div className="certificate-info-item">
                <span>ISSUED ON</span>
                <strong>10 December 2026</strong>
              </div>

              <div className="certificate-info-item">
                <span>CERTIFICATE ID</span>
                <strong>MAHIR-C-2026-Z97A-WVYQ-9HSN</strong>
              </div>

              <div className="certificate-info-item">
                <span>FIELD</span>
                <strong>WEB DEVELOPMENT</strong>
              </div>
            </div>

            {/* VIEW CERTIFICATE */}
            <a
              href={certificateImage}
              target="_blank"
              rel="noreferrer"
              className="certificate-view-button"
            >
              <span>VIEW FULL CERTIFICATE</span>
              <span className="certificate-button-arrow">↗</span>
            </a>

            <div className="certificate-bottom-label">
              <span>LEARNING TODAY, BUILDING TOMORROW.</span>
              <span>RZX_004</span>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="certificate-section-footer">
          <span>
            <i className="certificate-live-dot" />
            CONTINUOUS LEARNING / ACTIVE
          </span>

          <span>ROY ZX © 2026</span>
        </div>
      </div>
    </section>
  )
}

export default Certificate
