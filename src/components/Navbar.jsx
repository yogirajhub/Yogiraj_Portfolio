import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.replace('#', ''))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.4 }
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      style={{
        ...navStyles.nav,
        background: scrolled ? 'rgba(8,8,15,0.9)' : 'transparent',
        boxShadow: scrolled ? '0 1px 0 rgba(255,255,255,0.06)' : 'none',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
      }}
    >
      <div style={navStyles.inner}>
        {/* Logo */}
        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={navStyles.logo}
        >
          <span style={navStyles.logoBracket}>&lt;</span>
          <span style={navStyles.logoYG}>YG</span>
          <span style={navStyles.logoBracket}>/&gt;</span>
        </a>

        {/* Desktop Nav */}
        <div style={navStyles.links}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
              style={{
                ...navStyles.link,
                color: activeSection === link.href.replace('#', '') ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              }}
            >
              {link.label}
              {activeSection === link.href.replace('#', '') && (
                <span style={navStyles.activeDot} />
              )}
            </a>
          ))}
        </div>

        {/* ── ADDED: ctaGroup wraps Resume + Hire Me together ── */}
        <div style={navStyles.ctaGroup}>
          <a
            href="https://drive.google.com/file/d/1jwoitZ2TTjHCu5TdbJSsAB42bcq6l4eQ/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            style={navStyles.resume}
          >
            Resume
          </a>

          <a
            href="mailto:yogirajgautam18@gmail.com"
            style={navStyles.cta}
          >
            Hire Me
          </a>
        </div>
        {/* ── END ADDED ── */}

        {/* Mobile hamburger */}
        <button
          style={navStyles.hamburger}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span style={{ ...navStyles.bar, transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
          <span style={{ ...navStyles.bar, opacity: menuOpen ? 0 : 1, transform: menuOpen ? 'scaleX(0)' : 'none' }} />
          <span style={{ ...navStyles.bar, transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        style={{
          ...navStyles.mobileMenu,
          maxHeight: menuOpen ? '400px' : '0',
          opacity: menuOpen ? 1 : 0,
        }}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
            style={navStyles.mobileLink}
          >
            {link.label}
          </a>
        ))}
        {/* ── ADDED: Resume in mobile menu ── */}
        <a
          href="https://drive.google.com/file/d/1jwoitZ2TTjHCu5TdbJSsAB42bcq6l4eQ/view?usp=drivesdk"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...navStyles.mobileLink, color: 'var(--accent-cyan)' }}
        >
          Resume ↗
        </a>
        {/* ── END ADDED ── */}
        <a href="mailto:yogirajgautam18@gmail.com" style={{ ...navStyles.mobileLink, color: 'var(--accent-cyan)' }}>
          Hire Me →
        </a>
      </div>
    </nav>
  )
}

const navStyles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    transition: 'background 0.3s ease, box-shadow 0.3s ease',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    height: 72,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 18,
    fontWeight: 700,
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: 2,
  },
  logoBracket: {
    color: 'var(--accent-cyan)',
    opacity: 0.7,
  },
  logoYG: {
    color: 'var(--text-primary)',
    letterSpacing: '0.05em',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: 36,
    '@media(max-width:768px)': { display: 'none' },
  },
  link: {
    fontFamily: 'DM Sans, sans-serif',
    fontSize: 14,
    fontWeight: 500,
    textDecoration: 'none',
    letterSpacing: '0.03em',
    position: 'relative',
    paddingBottom: 2,
    transition: 'color 0.2s ease',
  },
  activeDot: {
    position: 'absolute',
    bottom: -4,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 4,
    height: 4,
    borderRadius: '50%',
    background: 'var(--accent-cyan)',
  },
  // ── ADDED ──
  ctaGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  resume: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    padding: '8px 20px',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 6,
    transition: 'border-color 0.2s ease, color 0.2s ease',
  },
  // ── END ADDED ──
  cta: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--accent-cyan)',
    textDecoration: 'none',
    padding: '8px 20px',
    border: '1px solid rgba(0,212,255,0.3)',
    borderRadius: 6,
    transition: 'background 0.2s ease, box-shadow 0.2s ease',
  },
  hamburger: {
    display: 'none',
    flexDirection: 'column',
    gap: 5,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 4,
  },
  bar: {
    display: 'block',
    width: 24,
    height: 1.5,
    background: 'var(--text-primary)',
    borderRadius: 2,
    transition: 'transform 0.3s ease, opacity 0.3s ease',
  },
  mobileMenu: {
    overflow: 'hidden',
    transition: 'max-height 0.4s ease, opacity 0.4s ease',
    background: 'rgba(8,8,15,0.97)',
    borderTop: '1px solid var(--border-card)',
    display: 'flex',
    flexDirection: 'column',
    padding: '0 24px',
  },
  mobileLink: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 16,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    padding: '16px 0',
    borderBottom: '1px solid var(--border-card)',
    letterSpacing: '0.05em',
  },
}

// Add media query styles for hamburger/links
const style = document.createElement('style')
style.textContent = `
  @media (max-width: 768px) {
    nav div[style*="gap: 36px"] { display: none !important; }
    nav a[style*="Hire Me"] { display: none !important; }
    nav button[aria-label="Toggle menu"] { display: flex !important; }
  }
`
document.head.appendChild(style)

export default Navbar