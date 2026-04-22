const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.left}>
          <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={styles.logo}>
            <span style={styles.bracket}>&lt;</span>
            <span style={styles.logoText}>YG</span>
            <span style={styles.bracket}>/&gt;</span>
          </a>
          <p style={styles.tagline}>
            Building AI systems that talk, think, and convert.
          </p>
        </div>

        <div style={styles.center}>
          {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
              }}
              style={styles.link}
            >
              {item}
            </a>
          ))}
        </div>

        <div style={styles.right}>
          <div style={styles.socialRow}>
            <a href="https://github.com/yogirajhub" target="_blank" rel="noopener noreferrer" style={styles.social}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
            </a>
            <a href="https://linkedin.com/in/yogirajgautam" target="_blank" rel="noopener noreferrer" style={styles.social}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="mailto:yogirajgautam18@gmail.com" style={styles.social}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="M22 7l-10 7L2 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div style={styles.bottom}>
        <div style={styles.divider} />
        <div style={styles.bottomRow}>
          <p style={styles.copyright}>
            © {year} Yogiraj Gautam. Designed & built with passion.
          </p>
          <p style={styles.madeWith}>
            <span style={styles.heartSpan}>♥</span> FastAPI · React · AI
          </p>
        </div>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: 'var(--bg-primary)',
    borderTop: '1px solid var(--border-card)',
    padding: '48px 0 24px',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 40,
    flexWrap: 'wrap',
  },
  left: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  logo: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 20,
    fontWeight: 700,
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: 2,
  },
  bracket: {
    color: 'var(--accent-cyan)',
    opacity: 0.7,
  },
  logoText: {
    color: 'var(--text-primary)',
  },
  tagline: {
    fontSize: 13,
    color: 'var(--text-muted)',
    fontWeight: 300,
    maxWidth: 220,
    lineHeight: 1.5,
  },
  center: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  link: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
    fontWeight: 400,
  },
  right: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    alignItems: 'flex-end',
  },
  socialRow: {
    display: 'flex',
    gap: 12,
  },
  social: {
    width: 40,
    height: 40,
    borderRadius: 10,
    background: 'var(--bg-card)',
    border: '1px solid var(--border-card)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    transition: 'border-color 0.2s ease, color 0.2s ease, transform 0.2s ease',
  },
  bottom: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    marginTop: 40,
  },
  divider: {
    height: 1,
    background: 'var(--border-card)',
    marginBottom: 20,
  },
  bottomRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  copyright: {
    fontSize: 12,
    color: 'var(--text-muted)',
  },
  madeWith: {
    fontSize: 12,
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  heartSpan: {
    color: '#f472b6',
  },
}

export default Footer
