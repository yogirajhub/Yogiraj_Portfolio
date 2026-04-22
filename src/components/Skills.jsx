const skillGroups = [
  {
    category: 'Languages',
    color: 'var(--accent-cyan)',
    icon: '{ }',
    skills: ['Python', 'JavaScript', 'Java', 'SQL', 'C'],
  },
  {
    category: 'Frameworks',
    color: 'var(--accent-violet)',
    icon: '⚙',
    skills: ['FastAPI', 'Node.js', 'Express.js', 'React.js', 'MVC'],
  },
  {
    category: 'AI / ML',
    color: '#f472b6',
    icon: '🧠',
    skills: ['LLM Integration', 'RAG Architecture', 'Voice AI', 'STT / TTS', 'Agent Building', 'Groq LLM'],
  },
  {
    category: 'Databases',
    color: '#34d399',
    icon: '🗄',
    skills: ['MongoDB', 'MySQL', 'Azure Cosmos DB'],
  },
  {
    category: 'Infrastructure',
    color: '#fb923c',
    icon: '🔧',
    skills: ['WebSockets', 'REST APIs', 'Twilio', 'Git', 'GitHub'],
  },
  {
    category: 'CS Fundamentals',
    color: '#a78bfa',
    icon: '📚',
    skills: ['DSA', 'OOP', 'DBMS', 'OS', 'Computer Networks'],
  },
]

const coreSkills = [
  { name: 'Backend Development', pct: 90 },
  { name: 'AI / LLM Integration', pct: 85 },
  { name: 'WebSocket & Real-Time', pct: 82 },
  { name: 'RAG Architecture', pct: 80 },
  { name: 'Full Stack (MERN)', pct: 75 },
]

const Skills = () => {
  return (
    <section id="skills" className="section" style={styles.section}>
      <div style={styles.container}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 64 }}>
          <p className="section-label" style={{ justifyContent: 'center' }}>What I Work With</p>
          <h2 className="section-title">
            Technical <span className="gradient-text">Arsenal</span>
          </h2>
          <p style={styles.subtitle}>
            From backend APIs to voice AI pipelines — here's the stack I build with.
          </p>
        </div>

        {/* Skill groups */}
        <div style={styles.groupGrid}>
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              className="glass-card reveal"
              style={{
                ...styles.groupCard,
                transitionDelay: `${gi * 0.08}s`,
              }}
            >
              <div style={styles.groupHeader}>
                <span style={{ ...styles.groupIcon, color: group.color }}>
                  {group.icon}
                </span>
                <h3 style={{ ...styles.groupTitle, color: group.color }}>
                  {group.category}
                </h3>
              </div>
              <div style={styles.badgeWrap}>
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      ...styles.badge,
                      borderColor: `${group.color}33`,
                      color: group.color,
                      background: `${group.color}0d`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core competency bars */}
        <div className="reveal" style={styles.barsSection}>
          <h3 style={styles.barsTitle}>Core Competencies</h3>
          <div style={styles.barsList}>
            {coreSkills.map(({ name, pct }) => (
              <div key={name} style={styles.barRow}>
                <div style={styles.barMeta}>
                  <span style={styles.barName}>{name}</span>
                  <span style={styles.barPct}>{pct}%</span>
                </div>
                <div style={styles.barTrack}>
                  <div
                    style={{
                      ...styles.barFill,
                      width: `${pct}%`,
                    }}
                  />
                </div>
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
    position: 'relative',
    overflow: 'hidden',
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
  groupGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: 20,
    marginBottom: 60,
  },
  groupCard: {
    padding: '24px',
    borderRadius: 16,
  },
  groupHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  groupIcon: {
    fontSize: 18,
    fontFamily: 'monospace',
    fontWeight: 700,
  },
  groupTitle: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 14,
    fontWeight: 700,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
  },
  badgeWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  badge: {
    padding: '5px 12px',
    borderRadius: 100,
    fontSize: 12,
    fontWeight: 500,
    border: '1px solid',
    letterSpacing: '0.02em',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    cursor: 'default',
  },
  barsSection: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-card)',
    borderRadius: 20,
    padding: '36px 40px',
  },
  barsTitle: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 20,
    fontWeight: 700,
    color: 'var(--text-primary)',
    marginBottom: 28,
  },
  barsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  barRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  barMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  barName: {
    fontSize: 14,
    fontWeight: 500,
    color: 'var(--text-primary)',
  },
  barPct: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--accent-cyan)',
    fontFamily: 'Syne, sans-serif',
  },
  barTrack: {
    height: 4,
    background: 'rgba(255,255,255,0.06)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-violet))',
    borderRadius: 2,
    transition: 'width 1.2s cubic-bezier(0.22,1,0.36,1) 0.3s',
  },
}

export default Skills
