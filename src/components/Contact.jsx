import { useState } from 'react'

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('yogirajgautam18@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const socials = [
    {
      name: 'GitHub',
      handle: 'yogirajhub',
      url: 'https://github.com/yogirajhub',
      color: '#eeeef5',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      handle: 'Yogiraj Gautam',
      url: 'https://linkedin.com/in/yogirajgautam',
      color: '#0a66c2',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
    },
    {
      name: 'Email',
      handle: 'yogirajgautam18@gmail.com',
      url: 'mailto:yogirajgautam18@gmail.com',
      color: '#ea4335',
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="M22 7l-10 7L2 7"/>
        </svg>
      ),
    },
  ]

  return (
    <section id="contact" className="section" style={styles.section}>
      <div style={styles.container}>
        <div className="reveal">
          {/* Hero text */}
          <div style={styles.heroText}>
            <p className="section-label" style={{ justifyContent: 'center' }}>Get In Touch</p>
            <h2 style={styles.heading}>
              Let's Build Something
              <br />
              <span className="gradient-text">Impactful Together</span>
            </h2>
            <p style={styles.tagline}>
              Whether you're looking for an AI backend engineer, want to collaborate on a voice AI project,
              or just want to talk tech — my inbox is always open.
            </p>
          </div>

          {/* Main contact card */}
          <div style={styles.mainCard}>
            {/* Orbs */}
            <div style={styles.cardOrbCyan} />
            <div style={styles.cardOrbViolet} />

            <div style={styles.cardContent}>
              {/* Email block */}
              <div style={styles.emailBlock}>
                <p style={styles.emailLabel}>PRIMARY CONTACT</p>
                <div style={styles.emailRow}>
                  <span style={styles.email}>yogirajgautam18@gmail.com</span>
                  <button onClick={copyEmail} style={styles.copyBtn}>
                    {copied ? (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        Copied!
                      </>
                    ) : (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="9" y="9" width="13" height="13" rx="2"/>
                          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
                        </svg>
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* CTA */}
                <a href="mailto:yogirajgautam18@gmail.com" className="btn-primary" style={styles.emailCta}>
                  Send Me an Email
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                  </svg>
                </a>
              </div>

              {/* Divider */}
              <div style={styles.divider} />

              {/* Social links */}
              <div style={styles.socialBlock}>
                <p style={styles.socialLabel}>FIND ME ON</p>
                <div style={styles.socialGrid}>
                  {socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.socialCard}
                    >
                      <div style={{ ...styles.socialIcon, color: s.color }}>
                        {s.icon}
                      </div>
                      <div>
                        <p style={styles.socialName}>{s.name}</p>
                        <p style={styles.socialHandle}>{s.handle}</p>
                      </div>
                      <svg
                        style={styles.socialArrow}
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M7 17l10-10M7 7h10v10"/>
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Info pills */}
          <div style={styles.infoRow}>
            {[
              { icon: '📍', text: 'Greater Noida, UP' },
              { icon: '⏰', text: 'Responds within 24 hrs' },
              { icon: '✅', text: 'Open to Opportunities' },
            ].map(({ icon, text }) => (
              <div key={text} style={styles.infoPill}>
                <span>{icon}</span>
                <span style={styles.infoPillText}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    background: 'var(--bg-secondary)',
  },
  container: {
    maxWidth: 900,
    margin: '0 auto',
    padding: '0 24px',
  },
  heroText: {
    textAlign: 'center',
    marginBottom: 48,
  },
  heading: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 'clamp(2rem, 4vw, 3.2rem)',
    fontWeight: 800,
    lineHeight: 1.1,
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
    marginBottom: 16,
  },
  tagline: {
    fontSize: 15,
    lineHeight: 1.75,
    color: 'var(--text-secondary)',
    fontWeight: 300,
    maxWidth: 520,
    margin: '0 auto',
  },
  mainCard: {
    position: 'relative',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-card)',
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 24,
  },
  cardOrbCyan: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: '50%',
    background: 'rgba(0,212,255,0.06)',
    filter: 'blur(60px)',
    top: -100,
    right: -50,
    pointerEvents: 'none',
  },
  cardOrbViolet: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: '50%',
    background: 'rgba(139,92,246,0.06)',
    filter: 'blur(60px)',
    bottom: -80,
    left: -50,
    pointerEvents: 'none',
  },
  cardContent: {
    position: 'relative',
    zIndex: 1,
    padding: '40px',
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    gap: 40,
    alignItems: 'center',
  },
  emailBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  emailLabel: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
  },
  emailRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  email: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 15,
    fontWeight: 600,
    color: 'var(--accent-cyan)',
  },
  copyBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    padding: '4px 10px',
    background: 'rgba(0,212,255,0.08)',
    border: '1px solid rgba(0,212,255,0.2)',
    borderRadius: 6,
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    transition: 'color 0.2s',
    fontFamily: 'DM Sans, sans-serif',
  },
  emailCta: {
    marginTop: 4,
    width: 'fit-content',
  },
  divider: {
    width: 1,
    alignSelf: 'stretch',
    background: 'var(--border-card)',
  },
  socialBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  socialLabel: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.15em',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
  },
  socialGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  socialCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '12px 16px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid var(--border-card)',
    borderRadius: 12,
    textDecoration: 'none',
    transition: 'border-color 0.2s ease, background 0.2s ease, transform 0.2s ease',
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    background: 'rgba(255,255,255,0.04)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  socialName: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 13,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 2,
  },
  socialHandle: {
    fontSize: 11,
    color: 'var(--text-muted)',
    letterSpacing: '0.02em',
  },
  socialArrow: {
    color: 'var(--text-muted)',
    marginLeft: 'auto',
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: 16,
    flexWrap: 'wrap',
  },
  infoPill: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 18px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-card)',
    borderRadius: 100,
    fontSize: 13,
    color: 'var(--text-secondary)',
  },
  infoPillText: {
    fontWeight: 400,
  },
}

export default Contact
