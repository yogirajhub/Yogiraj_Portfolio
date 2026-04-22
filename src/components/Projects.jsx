import { useState } from 'react'

const projects = [
  {
    id: 'closerx',
    featured: true,
    tag: 'Featured Project',
    title: 'CloserX AI',
    subtitle: 'Real-Time AI Voice Calling Agent',
    problem: 'BPO teams waste millions of man-hours on repetitive outbound calls. Human agents burn out. Leads go cold. CloserX AI replaces that entire workflow.',
    impact: '60–70% BPO workflow automation with self-learning capability',
    metrics: [
      { val: '60-70%', label: 'Workflow Automation' },
      { val: '<200ms', label: 'Avg Latency' },
      { val: '99.8%', label: 'Uptime' },
    ],
    tech: ['FastAPI', 'Twilio', 'Groq LLM', 'WebSockets', 'RAG', 'STT/TTS', 'VAD'],
    features: [
      'Streaming STT/TTS with Voice Activity Detection',
      'RAG-based semantic retrieval from knowledge base',
      'Smart natural fillers & latency optimization',
      'Self-learning from unknown queries',
      'SSML voice control for natural speech',
      'Production-grade logging & monitoring',
    ],
    accentColor: '#00d4ff',
    gradientFrom: 'rgba(0,212,255,0.06)',
    gradientTo: 'rgba(139,92,246,0.06)',
    year: '2026',
  },
  {
    id: 'urbanstay',
    featured: false,
    tag: 'Full Stack',
    title: 'UrbanStay',
    subtitle: 'Accommodation Booking Platform',
    problem: 'Urban accommodation platforms suffer from clunky UX and poor conversion funnels. UrbanStay was built to solve exactly that.',
    impact: '20% increase in booking conversion rate through improved UI/UX',
    metrics: [
      { val: '+20%', label: 'Conversion Rate' },
      { val: 'MERN', label: 'Stack' },
      { val: 'MVC', label: 'Architecture' },
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth'],
    features: [
      'Full auth system (signup, login, logout)',
      'MVC architecture for clean separation',
      'Responsive, conversion-optimized UI',
      'RESTful API design',
      'Secure authentication & authorization',
    ],
    accentColor: '#8b5cf6',
    gradientFrom: 'rgba(139,92,246,0.06)',
    gradientTo: 'rgba(244,114,182,0.06)',
    year: '2025',
  },
  {
    id: 'Smart Q&A System',
    featured: false,
    tag: 'Featured Project',
    title: 'Smart Q&A System',
    subtitle: 'AI-Powered Question Answering Platform',
    problem: 'Users struggle to find relevant information across vast knowledge bases. The Smart Q&A System provides an intuitive interface for seamless information retrieval.',
    impact: '40% reduction in time spent searching for information',
    metrics: [
      { val: '-40%', label: 'Search Time' },
      { val: 'MERN', label: 'Stack' },
      { val: 'MVP', label: 'Architecture' },
    ],
    tech: ['FastAPI','Groq LLM','React.js', 'Node.js', 'Express.js', 'MongoDB','WebSockets', 'JWT Auth'],
    features: [
      'Document Upload & Processing Upload PDFs and convert them into searchable knowledge.',
      'AI-Powered Q&A, Ask anything related to your document and get accurate, context-aware answers.',
      'Voice + Text Responses Get responses in both text and natural voice output.',
    ],
    accentColor: '#00d4ff',
    gradientFrom: 'rgba(0,212,255,0.06)',
    gradientTo: 'rgba(139,92,246,0.06)',
    year: '2026',
  },
]

const Projects = () => {
  const [hoveredFeature, setHoveredFeature] = useState(null)

  return (
    <section id="projects" className="section" style={styles.section}>
      <div style={styles.container}>
        <div className="reveal" style={{ marginBottom: 64 }}>
          <p className="section-label">What I've Built</p>
          <h2 className="section-title">
            Production-Ready <span className="gradient-text">Projects</span>
          </h2>
          <p style={styles.subtitle}>
            Not demos. Not tutorials. Real systems solving real problems.
          </p>
        </div>

        <div style={styles.projectsGrid}>
          {projects.map((project, pi) => (
            <div
              key={project.id}
              className="reveal"
              style={{ ...styles.projectCard, transitionDelay: `${pi * 0.15}s`, gridColumn: project.featured ? '1 / -1' : 'auto' }}
            >
              {/* Card inner */}
              <div
                style={{
                  ...styles.cardInner,
                  background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
                  border: `1px solid ${project.accentColor}22`,
                  flexDirection: project.featured ? 'row' : 'column',
                }}
              >
                {/* Left/Top: Info */}
                <div style={{ ...styles.infoSection, flex: project.featured ? '0 0 55%' : '1' }}>
                  <div style={styles.cardTop}>
                    <span style={{ ...styles.tagBadge, color: project.accentColor, borderColor: `${project.accentColor}44`, background: `${project.accentColor}11` }}>
                      {project.featured && <span style={styles.tagDot} />}
                      {project.tag}
                    </span>
                    <span style={styles.year}>{project.year}</span>
                  </div>

                  <h3 style={styles.projectTitle}>{project.title}</h3>
                  <p style={{ ...styles.projectSub, color: project.accentColor }}>{project.subtitle}</p>
                  <p style={styles.problemText}>{project.problem}</p>

                  {/* Impact highlight */}
                  <div style={{ ...styles.impactBox, borderColor: `${project.accentColor}33`, background: `${project.accentColor}0a` }}>
                    <span style={styles.impactIcon}>⚡</span>
                    <span style={{ ...styles.impactText, color: project.accentColor }}>{project.impact}</span>
                  </div>

                  {/* Metrics */}
                  <div style={styles.metricsRow}>
                    {project.metrics.map(({ val, label }) => (
                      <div key={label} style={styles.metric}>
                        <span style={{ ...styles.metricVal, color: project.accentColor }}>{val}</span>
                        <span style={styles.metricLabel}>{label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div style={styles.techRow}>
                    {project.tech.map((t) => (
                      <span key={t} className="tech-badge" style={{ borderColor: `${project.accentColor}33`, color: project.accentColor, background: `${project.accentColor}0d` }}>
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div style={styles.linkRow}>
                    <a
                      href="https://github.com/yogirajhub"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.linkBtn, borderColor: `${project.accentColor}44`, color: project.accentColor }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                      </svg>
                      View Code
                    </a>
                    <a
                      href="https://github.com/yogirajhub"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ ...styles.linkBtn, borderColor: `${project.accentColor}44`, color: project.accentColor }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                      </svg>
                      Live Demo
                    </a>
                  </div>
                </div>

                {/* Right/Bottom: Features */}
                <div style={{ ...styles.featuresSection, borderLeft: project.featured ? `1px solid ${project.accentColor}15` : 'none', borderTop: !project.featured ? `1px solid ${project.accentColor}15` : 'none' }}>
                  <p style={styles.featuresLabel}>Key Features</p>
                  <ul style={styles.featuresList}>
                    {project.features.map((f, fi) => (
                      <li
                        key={f}
                        style={{
                          ...styles.featureItem,
                          background: hoveredFeature === `${project.id}-${fi}` ? `${project.accentColor}0d` : 'transparent',
                        }}
                        onMouseEnter={() => setHoveredFeature(`${project.id}-${fi}`)}
                        onMouseLeave={() => setHoveredFeature(null)}
                      >
                        <span style={{ ...styles.featureDot, background: project.accentColor }} />
                        <span style={styles.featureText}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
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
  },
  subtitle: {
    fontSize: 15,
    color: 'var(--text-secondary)',
    marginTop: 12,
    fontWeight: 300,
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 24,
  },
  projectCard: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardInner: {
    display: 'flex',
    gap: 0,
    borderRadius: 20,
    overflow: 'hidden',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  infoSection: {
    padding: '36px',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '4px 12px',
    borderRadius: 100,
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    border: '1px solid',
  },
  tagDot: {
    width: 5,
    height: 5,
    borderRadius: '50%',
    background: 'currentColor',
    display: 'block',
    animation: 'pulse-glow 1.5s ease infinite',
  },
  year: {
    fontSize: 11,
    color: 'var(--text-muted)',
    fontFamily: 'Syne, sans-serif',
    fontWeight: 600,
    letterSpacing: '0.08em',
  },
  projectTitle: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 28,
    fontWeight: 800,
    color: 'var(--text-primary)',
    lineHeight: 1.1,
    letterSpacing: '-0.01em',
  },
  projectSub: {
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: '0.04em',
  },
  problemText: {
    fontSize: 14,
    lineHeight: 1.7,
    color: 'var(--text-secondary)',
    fontWeight: 300,
  },
  impactBox: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '12px 16px',
    borderRadius: 10,
    border: '1px solid',
  },
  impactIcon: { fontSize: 14 },
  impactText: {
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.02em',
  },
  metricsRow: {
    display: 'flex',
    gap: 24,
    padding: '16px 0',
    borderTop: '1px solid rgba(255,255,255,0.06)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  metric: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  metricVal: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 20,
    fontWeight: 700,
  },
  metricLabel: {
    fontSize: 10,
    color: 'var(--text-muted)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  techRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  linkRow: {
    display: 'flex',
    gap: 12,
    marginTop: 4,
  },
  linkBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 16px',
    border: '1px solid',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 600,
    fontFamily: 'Syne, sans-serif',
    letterSpacing: '0.04em',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'background 0.2s ease, transform 0.2s ease',
  },
  featuresSection: {
    flex: '1',
    padding: '36px',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  featuresLabel: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
  },
  featuresList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  featureItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    padding: '10px 12px',
    borderRadius: 8,
    cursor: 'default',
    transition: 'background 0.2s ease',
  },
  featureDot: {
    width: 5,
    height: 5,
    borderRadius: '50%',
    marginTop: 6,
    flexShrink: 0,
  },
  featureText: {
    fontSize: 13.5,
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
    fontWeight: 300,
  },
}

export default Projects
