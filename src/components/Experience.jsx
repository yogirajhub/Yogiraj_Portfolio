const experiences = [
  {
    role: 'Software Developer Intern',
    company: 'Clickites Pvt Ltd',
    location: 'Noida, Onsite',
    period: 'March 2026 — Present',
    type: 'Internship',
    current: true,
    accentColor: '#00d4ff',
    description:
      'Working as a core backend developer on Closyng.ai — a live AI calling agent MVP used in production. Responsible for the full backend architecture and real-time communication layer.',
    contributions: [
      'Designed and implemented complete backend using FastAPI with async architecture',
      'Built WebSocket streaming infrastructure for real-time voice data transmission',
      'Contributed to call manager services handling concurrent live sessions',
      'API design and integration for voice pipeline components (STT, TTS, LLM)',
      'Debugging, logging, and monitoring for production reliability',
    ],
    stack: ['FastAPI', 'WebSockets', 'Python', 'REST APIs'],
  },
  {
    role: 'Backend Development Trainee',
    company: 'Dreamvessels Technology Pvt. Ltd.',
    location: 'Noida, UP',
    period: 'April 2024 — July 2024',
    type: 'Traineeship',
    current: false,
    accentColor: '#8b5cf6',
    description:
      'First industry exposure building a resume filtering system. Learned real-world server-side development practices and translating business requirements into working features.',
    contributions: [
      'Developed an automated resume filtering engine using keyword/context matching',
      'Implemented server-side logic with Node.js and Express.js',
      'Built responsive UI with HTML5, CSS3, and JavaScript',
      'Added dynamic features including image slider section',
      'Practiced clean code standards and REST API design',
    ],
    stack: ['Node.js', 'Express.js', 'JavaScript', 'HTML5', 'CSS3'],
  },
]

const Experience = () => {
  return (
    <section id="experience" className="section" style={styles.section}>
      <div style={styles.container}>
        <div className="reveal" style={{ marginBottom: 64 }}>
          <p className="section-label">Work History</p>
          <h2 className="section-title">
            Where I've <span className="gradient-text">Contributed</span>
          </h2>
          <p style={styles.subtitle}>
            Real-world experience building AI systems that ship and scale.
          </p>
        </div>

        {/* Timeline */}
        <div style={styles.timeline}>
          {experiences.map((exp, i) => (
            <div
              key={exp.role + exp.company}
              className="reveal"
              style={{ ...styles.timelineItem, transitionDelay: `${i * 0.15}s` }}
            >
              {/* Left: timeline marker */}
              <div style={styles.markerCol}>
                <div style={{ ...styles.dot, background: exp.accentColor, boxShadow: `0 0 20px ${exp.accentColor}55` }}>
                  {exp.current && <div style={{ ...styles.dotPulse, background: exp.accentColor }} />}
                </div>
                {i < experiences.length - 1 && <div style={styles.connector} />}
              </div>

              {/* Right: content */}
              <div style={styles.contentCol}>
                <div
                  className="glass-card"
                  style={{ ...styles.expCard, borderColor: `${exp.accentColor}20` }}
                >
                  {/* Header */}
                  <div style={styles.cardHeader}>
                    <div>
                      <div style={styles.roleRow}>
                        <h3 style={styles.role}>{exp.role}</h3>
                        {exp.current && (
                          <span style={{ ...styles.currentBadge, background: `${exp.accentColor}15`, color: exp.accentColor, border: `1px solid ${exp.accentColor}44` }}>
                            <span style={{ ...styles.currentDot, background: exp.accentColor }} />
                            Current
                          </span>
                        )}
                      </div>
                      <div style={styles.metaRow}>
                        <span style={{ ...styles.company, color: exp.accentColor }}>{exp.company}</span>
                        <span style={styles.sep}>·</span>
                        <span style={styles.location}>{exp.location}</span>
                      </div>
                    </div>
                    <div style={styles.periodBadge}>
                      <span style={styles.period}>{exp.period}</span>
                      <span style={styles.type}>{exp.type}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p style={styles.description}>{exp.description}</p>

                  {/* Contributions */}
                  <div style={styles.contribSection}>
                    <p style={styles.contribLabel}>Key Contributions</p>
                    <ul style={styles.contribList}>
                      {exp.contributions.map((c) => (
                        <li key={c} style={styles.contribItem}>
                          <span style={{ ...styles.contribArrow, color: exp.accentColor }}>→</span>
                          <span style={styles.contribText}>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack */}
                  <div style={styles.stackRow}>
                    {exp.stack.map((s) => (
                      <span key={s} style={{ ...styles.stackBadge, color: exp.accentColor, borderColor: `${exp.accentColor}33`, background: `${exp.accentColor}0d` }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education card */}
        <div className="reveal" style={styles.eduCard}>
          <div style={styles.eduLeft}>
            <div style={styles.eduIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <div>
              <p style={styles.eduTitle}>I.E.C College of Engineering & Technology</p>
              <p style={styles.eduDegree}>B.Tech in Computer Science & Engineering</p>
            </div>
          </div>
          <div style={styles.eduRight}>
            <span style={styles.eduPeriod}>2022 — 2026</span>
            <div style={styles.eduGrades}>
              <span style={styles.eduGrade}>SGPA <strong style={{ color: 'var(--accent-cyan)' }}>7.2</strong></span>
              <span style={styles.eduGrade}>XII <strong style={{ color: 'var(--text-primary)' }}>85.4%</strong></span>
              <span style={styles.eduGrade}>X <strong style={{ color: 'var(--text-primary)' }}>82.8%</strong></span>
            </div>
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
    maxWidth: 1100,
    margin: '0 auto',
    padding: '0 24px',
  },
  subtitle: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    marginTop: 12,
    fontWeight: 300,
  },
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: 0,
    marginBottom: 40,
  },
  timelineItem: {
    display: 'flex',
    gap: 32,
    alignItems: 'stretch',
  },
  markerCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: 40,
    flexShrink: 0,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: '50%',
    marginTop: 28,
    flexShrink: 0,
    position: 'relative',
    zIndex: 1,
  },
  dotPulse: {
    position: 'absolute',
    inset: -4,
    borderRadius: '50%',
    opacity: 0.3,
    animation: 'pulse-glow 2s ease infinite',
  },
  connector: {
    flex: 1,
    width: 1,
    background: 'linear-gradient(to bottom, rgba(0,212,255,0.3), rgba(139,92,246,0.1))',
    marginTop: 8,
    marginBottom: 0,
    minHeight: 40,
  },
  contentCol: {
    flex: 1,
    paddingBottom: 32,
  },
  expCard: {
    borderRadius: 16,
    padding: '28px 32px',
    display: 'flex',
    flexDirection: 'column',
    gap: 18,
    marginTop: 16,
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 16,
    flexWrap: 'wrap',
  },
  roleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  role: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 20,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  currentBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    padding: '3px 10px',
    borderRadius: 100,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  currentDot: {
    width: 5,
    height: 5,
    borderRadius: '50%',
    animation: 'pulse-glow 1.5s ease infinite',
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  company: {
    fontSize: 14,
    fontWeight: 600,
  },
  sep: {
    color: 'var(--text-muted)',
  },
  location: {
    fontSize: 13,
    color: 'var(--text-secondary)',
  },
  periodBadge: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 4,
  },
  period: {
    fontSize: 12,
    color: 'var(--text-secondary)',
    fontFamily: 'Syne, sans-serif',
    fontWeight: 500,
    whiteSpace: 'nowrap',
  },
  type: {
    fontSize: 10,
    color: 'var(--text-muted)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  description: {
    fontSize: 14,
    lineHeight: 1.75,
    color: 'var(--text-secondary)',
    fontWeight: 300,
  },
  contribSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  contribLabel: {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
  },
  contribList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  contribItem: {
    display: 'flex',
    gap: 10,
    alignItems: 'flex-start',
  },
  contribArrow: {
    fontSize: 12,
    fontWeight: 700,
    marginTop: 2,
    flexShrink: 0,
  },
  contribText: {
    fontSize: 13.5,
    color: 'var(--text-secondary)',
    lineHeight: 1.6,
    fontWeight: 300,
  },
  stackRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    paddingTop: 4,
    borderTop: '1px solid var(--border-card)',
  },
  stackBadge: {
    padding: '4px 12px',
    borderRadius: 100,
    fontSize: 11.5,
    fontWeight: 500,
    border: '1px solid',
    letterSpacing: '0.02em',
  },
  eduCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
    padding: '24px 32px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-card)',
    borderRadius: 16,
    flexWrap: 'wrap',
  },
  eduLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  eduIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    background: 'rgba(0,212,255,0.06)',
    border: '1px solid rgba(0,212,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  eduTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: 'var(--text-primary)',
    marginBottom: 4,
  },
  eduDegree: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    fontWeight: 300,
  },
  eduRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 8,
  },
  eduPeriod: {
    fontSize: 12,
    color: 'var(--text-muted)',
    fontFamily: 'Syne, sans-serif',
  },
  eduGrades: {
    display: 'flex',
    gap: 16,
  },
  eduGrade: {
    fontSize: 12,
    color: 'var(--text-secondary)',
  },
}

export default Experience
