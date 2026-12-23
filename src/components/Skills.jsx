import './Skills.css'

const skills = [
  {
    name: 'HTML5',
    category: 'WEB STRUCTURE',
    percentage: 85,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS3',
    category: 'WEB STYLING',
    percentage: 80,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  },
  {
    name: 'Python',
    category: 'PROGRAMMING LANGUAGE',
    percentage: 70,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  },
  {
    name: 'JavaScript',
    category: 'PROGRAMMING LANGUAGE',
    percentage: 70,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  {
    name: 'React',
    category: 'FRONT-END LIBRARY',
    percentage: 65,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    name: 'Figma',
    category: 'UI / UX DESIGN',
    percentage: 70,
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
  },
  {
    name: 'Canva',
    category: 'GRAPHIC DESIGN',
    percentage: 85,
    customLogo: 'Canva',
    logoType: 'canva',
  },
  {
    name: 'English',
    category: 'LANGUAGE',
    percentage: 75,
    customLogo: 'EN',
  },
  {
    name: 'Maaddatud Diin',
    category: 'ISLAMIC STUDIES',
    percentage: 85,
    customLogo: ['مادة', 'الدين'],
    logoType: 'arabic',
  },
  {
    name: 'Arabic',
    category: 'LANGUAGE',
    percentage: 70,
    customLogo: ['الـ', 'عربية'],
    logoType: 'arabic',
  },
]

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-background-grid" />
      <div className="skills-glow skills-glow-left" />
      <div className="skills-glow skills-glow-right" />

      <div className="skills-container">
        {/* SECTION HEADER */}
        <div className="section-heading">
          <div className="section-eyebrow">
            <span className="section-line" />
            <span>MY CAPABILITIES</span>
            <span className="section-code">RZX / 003</span>
          </div>

          <h2>
            MY <span>SKILLS.</span>
          </h2>

          <p>
            Technologies, tools, and knowledge I continuously develop.
          </p>
        </div>

        {/* DIRECTORY HEADER */}
        <div className="skills-directory-header">
          <div>
            <span className="skills-directory-label">
              SYSTEM DIRECTORY
            </span>
            <h3>TECH_STACK / ROY_ZX</h3>
          </div>

          <div className="skills-online">
            <span />
            SKILL DATABASE ONLINE
          </div>
        </div>

        {/* SKILLS LIST */}
        <div className="skills-list">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill.name}>
              <div className="skill-card-index">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className={`skill-logo ${skill.logoType || ''}`}>
                {skill.logo ? (
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    loading="lazy"
                  />
                ) : Array.isArray(skill.customLogo) ? (
                  <span className="arabic-logo">
                    {skill.customLogo.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </span>
                ) : (
                  <span className="custom-skill-logo">
                    {skill.customLogo}
                  </span>
                )}
              </div>

              <div className="skill-information">
                <div className="skill-name-row">
                  <div>
                    <h3>{skill.name}</h3>
                    <span>{skill.category}</span>
                  </div>

                  <strong className="skill-percentage">
                    {skill.percentage}%
                  </strong>
                </div>

                <div className="skill-progress-track">
                  <div
                    className="skill-progress-fill"
                    style={{
                      '--skill-progress': `${skill.percentage}%`,
                    }}
                  />
                </div>
              </div>

              <div className="skill-card-indicator">
                <span />
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER */}
        <div className="skills-footer">
          <span>CONTINUOUS DEVELOPMENT / ROY ZX</span>
          <span>RZX_SKILL_DATABASE_003</span>
        </div>
      </div>
    </section>
  )
}

export default Skills