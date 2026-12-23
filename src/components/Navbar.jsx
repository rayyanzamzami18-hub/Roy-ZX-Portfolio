
import { useEffect, useState } from 'react'

const navigation = [
  { number: '01', label: 'HOME', href: '#home' },
  { number: '02', label: 'ABOUT', href: '#about' },
  { number: '03', label: 'SKILLS', href: '#skills' },
  { number: '04', label: 'CERTIFICATES', href: '#certificates' },
  { number: '05', label: 'PROJECTS', href: '#projects' },
  { number: '06', label: 'CONTACT', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35
      let currentSection = 'home'

      navigation.forEach((item) => {
        const section = document.getElementById(item.id)

        if (section && section.getBoundingClientRect().top <= marker) {
          currentSection = item.id
        }
      })

      // Pastikan CONTACT aktif ketika mencapai bagian paling bawah.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = 'contact'
      }

      setActiveSection(currentSection)
    }

    updateActiveSection()

    window.addEventListener('scroll', updateActiveSection, {
      passive: true,
    })

    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <header className="navbar">

      {/* BRAND / LOGO */}
      <a href="#home" className="navbar-brand" aria-label="Roy ZX Home">
        <div className="brand-symbol">
          <span>RZ</span>
        </div>

        <span className="brand-text">
          <strong>ROY ZX</strong>
          <small>PERSONAL DIGITAL SPACE</small>
        </span>
      </a>

      {/* MOBILE MENU BUTTON */}
      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
        <span className="menu-icon">{menuOpen ? '×' : '☰'}</span>
      </button>

      {/* NAVIGATION */}
      <nav className={`navbar-menu ${menuOpen ? 'menu-open' : ''}`}>
        {navigation.map((item) => (
          <a
            key={item.number}
            href={item.href}
            className={`nav-link ${
              activeSection === item.id ? 'active' : ''
            }`}
            onClick={() => setMenuOpen(false)}
            aria-current={activeSection === item.id ? 'location' : undefined}
          >
            <span className="nav-number">{item.number}</span>
            <span className="nav-label">{item.label}</span>
            <span className="nav-indicator" />
          </a>
        ))}
      </nav>

      {/* SYSTEM STATUS */}
      <div className="navbar-status">
        <span className="status-dot" />
        <span>SYSTEM ONLINE</span>
      </div>

      <div className="navbar-decoration" />
    </header>
  )
}

export default Navbar
