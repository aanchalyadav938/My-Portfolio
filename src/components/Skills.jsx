import React, { useRef, useEffect, useState } from 'react'
import styles from './Skills.module.css'

function useReveal() {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(true); obs.disconnect() }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, v]
}

const CATEGORIES = [
  {
    title: 'Frontend & UI',
    icon: '⚡',
    skills: [
      { name: 'ReactJS', level: 88 },
      { name: 'HTML5 / CSS3', level: 92 },
      { name: 'JavaScript ES6+', level: 85 },
      { name: 'Responsive Design', level: 90 },
    ],
  },
  {
    title: 'Backend & APIs',
    icon: '🔧',
    skills: [
      { name: 'Node.js / Express', level: 72 },
      { name: 'REST API Integration', level: 80 },
      { name: 'MongoDB', level: 68 },
      { name: 'MySQL / PostgreSQL', level: 60 },
    ],
  },
  {
    title: 'Design & Tooling',
    icon: '🎨',
    skills: [
      { name: 'Figma (Wireframing)', level: 78 },
      { name: 'Git / GitHub', level: 85 },
      { name: 'Docker (Basic)', level: 45 },
      { name: 'VS Code / npm', level: 92 },
    ],
  },
]

export default function Skills() {
  const [ref, visible] = useReveal()

  return (
    <section className="section" id="skills" style={{ background: 'var(--bg-card)' }} ref={ref}>
      <div className="container">
        <p className="section-label">Skills</p>
        <h2 className="section-title">What I work with.</h2>

        <div className={styles.grid}>
          {CATEGORIES.map((cat, ci) => (
            <div
              key={cat.title}
              className={styles.card}
              style={{ transitionDelay: `${ci * 0.1}s`, opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)' }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.icon}>{cat.icon}</span>
                <h3 className={styles.cardTitle}>{cat.title}</h3>
              </div>
              <div className={styles.bars}>
                {cat.skills.map(({ name, level }, si) => (
                  <div key={name} className={styles.barRow}>
                    <div className={styles.barMeta}>
                      <span className={styles.barName}>{name}</span>
                      <span className={styles.barPct}>{level}%</span>
                    </div>
                    <div className={styles.barTrack}>
                      <div
                        className={styles.barFill}
                        style={{
                          width: visible ? `${level}%` : '0%',
                          transitionDelay: `${ci * 0.1 + si * 0.07}s`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
