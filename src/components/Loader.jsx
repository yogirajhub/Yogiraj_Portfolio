import { useEffect, useState } from 'react'

const Loader = () => {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 40)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress > 40) setPhase(1)
    if (progress > 75) setPhase(2)
  }, [progress])

  return (
    <div style={styles.wrapper}>
      {/* Background orbs */}
      <div style={{ ...styles.orb, ...styles.orbCyan }} />
      <div style={{ ...styles.orb, ...styles.orbViolet }} />

      <div style={styles.content}>
        {/* Logo mark */}
        <div style={styles.logoMark}>
          <span style={styles.logoY}>Y</span>
          <span style={styles.logoG}>G</span>
        </div>

        {/* Name reveal */}
        <div style={styles.nameWrapper}>
          <p style={{ ...styles.nameLabel, opacity: phase >= 1 ? 1 : 0 }}>
            YOGIRAJ GAUTAM
          </p>
          <p style={{ ...styles.roleLabel, opacity: phase >= 2 ? 1 : 0 }}>
            AI & Backend Engineer
          </p>
        </div>

        {/* Progress bar */}
        <div style={styles.progressTrack}>
          <div style={{ ...styles.progressBar, width: `${progress}%` }} />
        </div>
        <p style={styles.progressNum}>{String(progress).padStart(3, '0')}</p>
      </div>
    </div>
  )
}

const styles = {
  wrapper: {
    position: 'fixed',
    inset: 0,
    background: '#08080f',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    overflow: 'hidden',
  },
  orb: {
    position: 'absolute',
    borderRadius: '50%',
    filter: 'blur(100px)',
    opacity: 0.15,
    pointerEvents: 'none',
  },
  orbCyan: {
    width: 500,
    height: 500,
    background: '#00d4ff',
    top: -100,
    right: -100,
  },
  orbViolet: {
    width: 400,
    height: 400,
    background: '#8b5cf6',
    bottom: -100,
    left: -100,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 24,
  },
  logoMark: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    height: 80,
    borderRadius: 16,
    border: '1px solid rgba(0,212,255,0.3)',
    background: 'rgba(0,212,255,0.05)',
    animation: 'pulse-glow 2s ease infinite',
  },
  logoY: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 32,
    fontWeight: 800,
    color: '#00d4ff',
  },
  logoG: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 22,
    fontWeight: 600,
    color: '#8b5cf6',
    marginTop: 8,
  },
  nameWrapper: {
    textAlign: 'center',
  },
  nameLabel: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '0.25em',
    color: '#eeeef5',
    transition: 'opacity 0.5s ease',
  },
  roleLabel: {
    fontFamily: 'DM Sans, sans-serif',
    fontSize: 13,
    fontWeight: 400,
    letterSpacing: '0.1em',
    color: '#8b8ba8',
    marginTop: 6,
    transition: 'opacity 0.5s ease 0.2s',
  },
  progressTrack: {
    width: 200,
    height: 1,
    background: 'rgba(255,255,255,0.08)',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 8,
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg, #00d4ff, #8b5cf6)',
    borderRadius: 2,
    transition: 'width 0.04s linear',
  },
  progressNum: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.15em',
    color: '#3f3f58',
  },
}

export default Loader
