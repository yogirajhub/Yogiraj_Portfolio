const achievements = [
  {
    icon: '🥇',
    title: 'Gold Medalist — Kabaddi',
    subtitle: 'AKTU Zonal Sports Competition 2023',
    desc: 'Competed at the university-level AKTU zonal championship, winning gold for the college team. Leadership under pressure on the field.',
    tag: 'Sports',
    color: '#f59e0b',
  },
  {
    icon: '🏏',
    title: 'State-Level Cricketer',
    subtitle: 'MPCA — Madhya Pradesh Cricket Association',
    desc: 'Represented at state level in cricket. Discipline, strategy, and team coordination developed through years of competitive play.',
    tag: 'Sports',
    color: '#34d399',
  },
  {
    icon: '🎯',
    title: 'Event Coordinator',
    subtitle: 'INNOVISION Annual Fest 2023 & 2024',
    desc: 'Led and managed technical events at college annual fest for two consecutive years. Handled logistics, team coordination, and execution.',
    tag: 'Leadership',
    color: '#8b5cf6',
  },
  {
    icon: '📜',
    title: 'Full Stack Certification',
    subtitle: 'MERN Stack — Apna College Sigma Batch',
    desc: 'Completed comprehensive full-stack development course covering MongoDB, Express.js, React.js, and Node.js with real project work.',
    tag: 'Certification',
    color: '#00d4ff',
  },
]

const sportsTraits = [
  { trait: 'Discipline', icon: '⚡' },
  { trait: 'Team Spirit', icon: '🤝' },
  { trait: 'Leadership', icon: '👑' },
  { trait: 'Resilience', icon: '💪' },
]

const Achievements = () => {
  return (
    <section id="achievements" className="section" style={styles.section}>
      <div style={styles.container}>
        <div className="reveal" style={{ marginBottom: 64 }}>
          <p className="section-label">Beyond the Terminal</p>
          <h2 className="section-title">
            Achievements &{' '}
            <span className="gradient-text">Recognition</span>
          </h2>
          <p style={styles.subtitle}>
            The same drive that wins gold medals fuels the code I ship.
          </p>
        </div>

        {/* Achievement Cards */}
        <div style={styles.grid}>
          {achievements.map((a, i) => (
            <div
              key={a.title}
              className="glass-card reveal"
              style={{
                ...styles.card,
                transitionDelay: `${i * 0.08}s`,
                borderColor: `${a.color}20`,
              }}
            >
              <div style={styles.cardTop}>
                <div style={{ ...styles.iconBox, background: `${a.color}12`, border: `1px solid ${a.color}30` }}>
                  <span style={styles.icon}>{a.icon}</span>
                </div>
                <span style={{ ...styles.tag, color: a.color, background: `${a.color}10`, border: `1px solid ${a.color}30` }}>
                  {a.tag}
                </span>
              </div>
              <h3 style={styles.title}>{a.title}</h3>
              <p style={{ ...styles.subtitle2, color: a.color }}>{a.subtitle}</p>
              <p style={styles.desc}>{a.desc}</p>
            </div>
          ))}
        </div>

        {/* Traits strip from sports */}
        <div className="reveal" style={styles.traitsSection}>
          <p style={styles.traitsLabel}>What Sport Taught Me</p>
          <div style={styles.traitsRow}>
            {sportsTraits.map(({ trait, icon }) => (
              <div key={trait} style={styles.traitItem}>
                <span style={styles.traitIcon}>{icon}</span>
                <span style={styles.traitText}>{trait}</span>
              </div>
            ))}
          </div>
          <p style={styles.traitsQuote}>
            "Discipline, leadership, and team spirit — skills I carry from the sports field into every sprint, 
            every deployment, and every code review."
          </p>
        </div>
      </div>
    </section>
  )
}

const styles = {
  section: {
    background: 'var(--bg-primary)',
  },
  container: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
  },
  subtitle: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    marginTop: 12,
    fontWeight: 300,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: 20,
    marginBottom: 40,
  },
  card: {
    padding: '28px',
    borderRadius: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
  tag: {
    padding: '4px 10px',
    borderRadius: 100,
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text-primary)',
    lineHeight: 1.3,
  },
  subtitle2: {
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: '0.02em',
  },
  desc: {
    fontSize: 13.5,
    lineHeight: 1.7,
    color: 'var(--text-secondary)',
    fontWeight: 300,
  },
  traitsSection: {
    padding: '36px 40px',
    background: 'linear-gradient(135deg, rgba(0,212,255,0.04), rgba(139,92,246,0.04))',
    border: '1px solid rgba(0,212,255,0.12)',
    borderRadius: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  traitsLabel: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'var(--accent-cyan)',
  },
  traitsRow: {
    display: 'flex',
    gap: 32,
    flexWrap: 'wrap',
  },
  traitItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  traitIcon: {
    fontSize: 20,
  },
  traitText: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 15,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  traitsQuote: {
    fontSize: 14,
    lineHeight: 1.75,
    color: 'var(--text-secondary)',
    fontStyle: 'italic',
    fontWeight: 300,
    borderLeft: '2px solid var(--accent-cyan)',
    paddingLeft: 16,
    maxWidth: 700,
  },
}

export default Achievements
