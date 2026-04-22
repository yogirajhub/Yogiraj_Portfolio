import { useState, useEffect, useRef } from 'react'

const words = ['Talk.', 'Think.', 'Convert.']

const Hero = () => {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const canvasRef = useRef(null)

  // Typewriter
  useEffect(() => {
    const current = words[wordIndex]
    const speed = isDeleting ? 60 : 100

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.slice(0, displayText.length + 1))
        if (displayText.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1800)
        }
      } else {
        setDisplayText(current.slice(0, displayText.length - 1))
        if (displayText.length === 0) {
          setIsDeleting(false)
          setWordIndex((i) => (i + 1) % words.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, wordIndex])

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random() * 0.4 + 0.1,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha})`
        ctx.fill()
      })

      // draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.05 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <section id="hero" style={heroStyles.section}>
      <canvas ref={canvasRef} style={heroStyles.canvas} />

      {/* Gradient orbs */}
      <div style={{ ...heroStyles.orb, ...heroStyles.orbCyan }} />
      <div style={{ ...heroStyles.orb, ...heroStyles.orbViolet }} />

      <div style={heroStyles.container}>
        <div style={heroStyles.content}>
          {/* Label */}
          <div style={heroStyles.badge}>
            <span>Available for full-time roles & internships</span>
          </div>

          {/* Main headline */}
          <h1 style={heroStyles.h1}>
            Yogiraj Gautam
          </h1>
          <h2 style={heroStyles.h2}>
            Building Real-Time AI Systems That &nbsp;
            <span className="gradient-text">
              {displayText}
              <span className="cursor-blink">|</span>
            </span>
          </h2>

          {/* Subheading */}
          <p style={heroStyles.sub}>
            Backend Engineer specializing in <strong style={{ color: 'var(--accent-cyan)' }}>voice AI agents</strong>,{' '}
            <strong style={{ color: 'var(--accent-violet)' }}>WebSocket streaming</strong>, and{' '}
            <strong style={{ color: 'var(--text-primary)' }}>RAG architectures</strong> — 
            building production-ready systems that deliver real business impact.
          </p>

          CTAs
          <div style={heroStyles.ctas}>
            <a
              href="#projects"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 17l10-10M7 7h10v10" />
              </svg>
            </a>
            <a
              href="#contact"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Contact Me
            </a>
          </div>

          {/* Stats strip */}
          <div style={heroStyles.stats}>
            {[
              { num: '2+', label: 'Years Coding' },
              { num: '60%+', label: 'BPO Automation' },
              { num: '2', label: 'Live Projects' },
              { num: '∞', label: 'Passion' },
            ].map(({ num, label }) => (
              <div key={label} style={heroStyles.stat}>
                <span style={heroStyles.statNum}>{num}</span>
                <span style={heroStyles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right side visual */}
        <div style={heroStyles.visual}>
          <div style={heroStyles.codeCard}>
            <div style={heroStyles.codeHeader}>
              <span style={{ ...heroStyles.dot, background: '#ff5f57' }} />
              <span style={{ ...heroStyles.dot, background: '#ffbd2e' }} />
              <span style={{ ...heroStyles.dot, background: '#28c840' }} />
              <span style={heroStyles.fileName}>closerx_agent.py</span>
            </div>
            <pre style={heroStyles.code}>{`
<span style="color:#8b8ba8"># CloserX AI Voice Agent</span>
<span style="color:#8b5cf6">@app</span>.websocket(<span style="color:#00d4ff">"/ws/call"</span>)
<span style="color:#c084fc">async def</span> <span style="color:#00d4ff">voice_agent</span>(ws):
  context = <span style="color:#c084fc">await</span> rag.retrieve()
  stream  = <span style="color:#c084fc">await</span> llm.stream(
    model=<span style="color:#00d4ff">"groq-llama3"</span>,
    context=context,
    vad=<span style="color:#f472b6">True</span>
  )
  <span style="color:#c084fc">async for</span> chunk <span style="color:#c084fc">in</span> stream:
    <span style="color:#c084fc">await</span> tts.speak(chunk)
    `}</pre>
            <div style={heroStyles.statusBar}>
              <span style={{ ...heroStyles.statusDot, animation: 'pulse-glow 1.5s ease infinite' }} />
              <span style={heroStyles.statusText}>Production — 99.8% uptime</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={heroStyles.scrollHint}>
        <div style={heroStyles.scrollLine} />
        <span style={heroStyles.scrollLabel}>SCROLL</span>
      </div>
    </section>
  )
}

const heroStyles = {
  section: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    paddingTop: 72,
  },
  canvas: {
    position: 'absolute',
    inset: 0,
    zIndex: 0,
    pointerEvents: 'none',
  },
  orb: {
    position: 'absolute',
    borderRadius: '50%',
    filter: 'blur(120px)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  orbCyan: {
    width: 600,
    height: 600,
    background: 'rgba(0, 212, 255, 0.08)',
    top: -200,
    right: -100,
  },
  orbViolet: {
    width: 500,
    height: 500,
    background: 'rgba(139, 92, 246, 0.08)',
    bottom: -150,
    left: -100,
  },
  container: {
    position: 'relative',
    zIndex: 1,
    maxWidth: 1200,
    width: '100%',
    margin: '0 auto',
    padding: '0 24px',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 60,
    alignItems: 'center',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: 28,
    animation: 'fadeInUp 0.8s cubic-bezier(0.22,1,0.36,1) both',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 14px',
    background: 'rgba(0,212,255,0.06)',
    border: '1px solid rgba(0,212,255,0.2)',
    borderRadius: 100,
    fontSize: 12,
    fontWeight: 500,
    color: 'var(--accent-cyan)',
    letterSpacing: '0.03em',
    width: 'fit-content',
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: 'var(--accent-cyan)',
    display: 'block',
    animation: 'pulse-glow 1.5s ease infinite',
  },
  h1: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 'clamp(2.6rem, 5vw, 4.2rem)',
    fontWeight: 800,
    lineHeight: 1.05,
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  sub: {
    fontSize: 17,
    lineHeight: 1.75,
    color: 'var(--text-secondary)',
    fontWeight: 300,
    maxWidth: 500,
  },
  ctas: {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap',
  },
  stats: {
    display: 'flex',
    gap: 32,
    paddingTop: 8,
    borderTop: '1px solid var(--border-card)',
    flexWrap: 'wrap',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  statNum: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 22,
    fontWeight: 700,
    color: 'var(--accent-cyan)',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: 500,
    color: 'var(--text-muted)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  visual: {
    display: 'flex',
    justifyContent: 'center',
    animation: 'fadeInRight 0.9s cubic-bezier(0.22,1,0.36,1) 0.2s both',
  },
  codeCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 16,
    overflow: 'hidden',
    width: '100%',
    maxWidth: 420,
    boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 40px rgba(0,212,255,0.05)',
    animation: 'float 6s ease-in-out', 
  },
  codeHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    padding: '12px 16px',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    background: 'rgba(255,255,255,0.02)',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
  },
  fileName: {
    fontSize: 11,
    color: 'var(--text-muted)',
    marginLeft: 8,
    fontFamily: 'monospace',
    letterSpacing: '0.03em',
  },
  code: {
    padding: '20px 20px',
    fontSize: 13,
    lineHeight: 1.9,
    fontFamily: "'Fira Code', 'Cascadia Code', monospace",
    color: 'var(--text-secondary)',
    overflowX: 'auto',
    whiteSpace: 'pre',
    margin: 0,
  },
  statusBar: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '10px 16px',
    borderTop: '1px solid rgba(255,255,255,0.06)',
    background: 'rgba(0,212,255,0.03)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#00ff88',
    display: 'block',
  },
  statusText: {
    fontSize: 11,
    color: '#00ff88',
    fontFamily: 'monospace',
    letterSpacing: '0.04em',
  },
  scrollHint: {
    position: 'absolute',
    bottom: 40,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    zIndex: 1,
  },
  scrollLine: {
    width: 1,
    height: 40,
    background: 'linear-gradient(to bottom, var(--accent-cyan), transparent)',
    animation: 'pulse-glow 2s ease infinite',
  },
  scrollLabel: {
    fontSize: 9,
    letterSpacing: '0.2em',
    color: 'var(--text-muted)',
    fontFamily: 'Syne, sans-serif',
    fontWeight: 600,
  },
}

export default Hero
