const About = () => {
  return (
    <section id="about" className="section" style={styles.section}>
      <div style={styles.container}>
        {/* Left - Story */}
        <div className="reveal-left">
          <p className="section-label">Who I Am</p>
          <h2 className="section-title" style={{ marginBottom: 32 }}>
            From Code to
            <br />
            <span className="gradient-text">Conversations</span>
          </h2>

          <div style={styles.storyBlock}>
            <p style={styles.paragraph}>
              I'm <strong style={{ color: 'var(--text-primary)' }}>Yogiraj Gautam</strong> — a backend engineer
              who builds the kind of AI systems that used to live only in science fiction. Based in Greater Noida,
              I'm currently in my final year of B.Tech in Computer Science, but I've spent the past two years
              shipping real production systems, not just side projects.
            </p>

            <p style={styles.paragraph}>
              My work started with MERN stack applications, but I quickly fell into the rabbit hole of{' '}
              <span style={{ color: 'var(--accent-cyan)' }}>real-time AI infrastructure</span> — voice pipelines,
              WebSocket streaming, LLM orchestration. Today, I build AI calling agents that handle thousands
              of conversations autonomously, automate 60–70% of BPO workflows, and get smarter with every call.
            </p>

            <p style={styles.paragraph}>
              I believe the best software is invisible — you don't notice it because it just works. That's
              what I obsess over: <span style={{ color: 'var(--accent-violet)' }}>low latency</span>,
              clean architecture, and systems that scale without breaking a sweat.
            </p>
          </div>

          {/* Quick facts */}
          <div style={styles.factGrid}>
            {[
              { icon: '📍', label: 'Location', val: 'Greater Noida, UP' },
              { icon: '🎓', label: 'Degree', val: 'B.Tech CSE (2026)' },
              { icon: '📧', label: 'Email', val: 'yogirajgautam18@gmail.com' },
              { icon: '🏆', label: 'SGPA', val: '7.2' },
            ].map(({ icon, label, val }) => (
              <div key={label} style={styles.fact}>
                <span style={styles.factIcon}>{icon}</span>
                <div>
                  <p style={styles.factLabel}>{label}</p>
                  <p style={styles.factVal}>{val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Highlights */}
        <div className="reveal-right" style={styles.right}>
          {[
            {
              tag: 'Core Strength',
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.8">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              ),
              title: 'Real-Time AI Systems',
              desc: 'Building voice AI agents that process speech, understand context, and respond in milliseconds. From STT/TTS pipelines to LLM orchestration — end to end.',
            },
            {
              tag: 'Architecture',
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-violet)" strokeWidth="1.8">
                  <rect x="2" y="3" width="7" height="7" rx="1"/><rect x="15" y="3" width="7" height="7" rx="1"/>
                  <rect x="2" y="14" width="7" height="7" rx="1"/><rect x="15" y="14" width="7" height="7" rx="1"/>
                  <path d="M9 6.5h6M9 17.5h6M5.5 10v4M18.5 10v4"/>
                </svg>
              ),
              title: 'Scalable Backend Design',
              desc: 'FastAPI + WebSockets for async performance, RAG architectures for intelligent retrieval, MongoDB and CosmosDB for distributed data — all wired for production.',
            },
            {
              tag: 'Mindset',
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-pink)" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
                </svg>
              ),
              title: 'Impact Over Code',
              desc: 'I don\'t just write code — I solve problems. Whether it\'s improving booking conversion by 20% or cutting BPO costs, the north star is always measurable impact.',
            },
          ].map(({ tag, icon, title, desc }, i) => (
            <div
              key={title}
              className="glass-card"
              style={{ ...styles.card, animationDelay: `${i * 0.1}s` }}
            >
              <div style={styles.cardTop}>
                <div style={styles.cardIcon}>{icon}</div>
                <span style={styles.cardTag}>{tag}</span>
              </div>
              <h3 style={styles.cardTitle}>{title}</h3>
              <p style={styles.cardDesc}>{desc}</p>
            </div>
          ))}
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
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 80,
    alignItems: 'start',
  },
  storyBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    marginBottom: 36,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 1.85,
    color: 'var(--text-secondary)',
    fontWeight: 300,
  },
  factGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
  },
  fact: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    padding: '12px 16px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-card)',
    borderRadius: 10,
  },
  factIcon: { fontSize: 18, marginTop: 1 },
  factLabel: {
    fontSize: 10,
    fontWeight: 600,
    color: 'var(--text-muted)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  factVal: {
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--text-primary)',
    letterSpacing: '0.01em',
  },
  right: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    paddingTop: 56,
  },
  card: {
    padding: '24px',
    borderRadius: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    background: 'rgba(255,255,255,0.04)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTag: {
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    background: 'rgba(255,255,255,0.04)',
    padding: '4px 10px',
    borderRadius: 100,
  },
  cardTitle: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  cardDesc: {
    fontSize: 13.5,
    lineHeight: 1.7,
    color: 'var(--text-secondary)',
    fontWeight: 300,
  },
}

export default About
