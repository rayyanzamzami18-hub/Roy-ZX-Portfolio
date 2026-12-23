
import profileImage from '../assets/Profile.jpeg'

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-background-grid" />
      <div className="about-glow about-glow-left" />
      <div className="about-glow about-glow-right" />

      <div className="about-container">
        {/* SECTION HEADER */}
        <div className="section-heading">
          <div className="section-eyebrow">
            <span className="section-line" />
            <span>GET TO KNOW ME</span>
            <span className="section-code">RZX / 002</span>
          </div>

          <h2>
            ABOUT <span>ME.</span>
          </h2>

          <p>Behind the code, there is a person with a vision.</p>
        </div>

        {/* ABOUT CONTENT */}
        <div className="about-content">

          {/* PROFILE IMAGE */}
          <div className="about-image-area">
            <div className="about-image-label">
              <span>IDENTITY PROFILE</span>
              <span>001 / RZX</span>
            </div>

            <div className="about-image-frame">
              <div className="about-image-back" />

              <div className="about-image-front">
                <img
                  src={profileImage}
                  alt="Roy ZX Profile"
                  className="about-profile-image"
                  onError={(event) => {
                    console.error('Profile image failed to load:', event.currentTarget.src)
                    event.currentTarget.style.display = 'none'
                  }}
                />

                <div className="about-image-overlay">
                  <span>PROFILE UNLOCKED</span>
                </div>
              </div>

              <span className="image-corner image-corner-tl" />
              <span className="image-corner image-corner-br" />
            </div>

            <div className="about-image-footer">
              <span>ROY ZX</span>
              <span>HUMAN / DEVELOPER</span>
            </div>
          </div>

          {/* ABOUT DESCRIPTION */}
          <div className="about-description">
            <div className="about-status">
              <span className="about-status-dot" />
              PERSONAL DATA / AVAILABLE
            </div>

            <h3>
              Hello, I'm <span>Rayyan Zamzami Kahfi</span>
            </h3>

            <p className="about-intro">
              Saya adalah seorang pelajar yang sedang mempelajari dunia
              teknologi, khususnya dalam bidang
              <strong> front-end development.</strong>
            </p>

            <p className="about-text">
              Saya memiliki ketertarikan dalam membangun website,
              mengeksplorasi teknologi baru, dan mengembangkan kemampuan
              melalui berbagai proyek serta pengalaman belajar.
            </p>

            <p className="about-text">
              Bagi saya, setiap kesalahan adalah kesempatan untuk belajar
              dan setiap proyek merupakan langkah untuk menjadi lebih baik.
            </p>

            <div className="about-divider" />

            <div className="about-information">
              <div className="about-info-item">
                <span>NAME</span>
                <strong>Rayyan Zamzami Kahfi</strong>
              </div>

              <div className="about-info-item">
                <span>Code Name</span>
                <strong>Roy ZX</strong>
              </div>

              <div className="about-info-item">
                <span>ROLE</span>
                <strong>STUDENT / DEVELOPER</strong>
              </div>

              <div className="about-info-item">
                <span>MAIN INTEREST</span>
                <strong>FRONT-END DEVELOPMENT</strong>
              </div>

              <div className="about-info-item">
                <span>CURRENT STATUS</span>
                <strong className="learning-status">ALWAYS LEARNING</strong>
              </div>
            </div>

            <div className="about-bottom-label">
              <span>BUILDING THE FUTURE, ONE LINE AT A TIME.</span>
              <span>RZX_002</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
