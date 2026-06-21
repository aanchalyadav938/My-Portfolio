import React, { useRef, useEffect, useState } from 'react'
import styles from './Education.module.css'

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

const EDU = [
  {
    degree: 'B.Tech – Computer Science & Engineering',
    institute: 'HNB Garhwal University (Central University)',
    year: '2023 – Present',
    meta: '4th Year · SGPA: 7.23',
  },
  {
    degree: '12th Standard – CBSE',
    institute: 'Senior Secondary School',
    year: '2023',
    meta: 'Percentage: 72%',
  },
  {
    degree: '10th Standard – CBSE',
    institute: 'Secondary School',
    year: '2021',
    meta: 'Percentage: 90%',
  },
]

const CERTS = [
  { name: 'HTML, CSS, JavaScript', org: 'KG Coding' },
  { name: 'ReactJS', org: 'Sheryians Coding School' },
  { name: 'JavaScript (Advanced)', org: 'Udemy' },
  { name: 'Figma for Developers', org: 'Scrimba (in progress)' },
]

export default function Education() {
  const [ref, visible] = useReveal()

  return (
    <section className="section" id="education" style={{ background: 'var(--bg-card)' }} ref={ref}>
      <div className={`container ${visible ? styles.visible : styles.hidden}`}>
        <div className={styles.grid}>
          <div>
            <p className="section-label">Education</p>
            <h2 className="section-title">Academic<br />background.</h2>
            <div className={styles.timeline}>
              {EDU.map((e, i) => (
                <div key={i} className={styles.timelineItem}>
                  <div className={styles.dot} />
                  <div className={styles.timelineBody}>
                    <h3 className={styles.degree}>{e.degree}</h3>
                    <p className={styles.institute}>{e.institute}</p>
                    <div className={styles.timeMeta}>
                      <span className={styles.year}>{e.year}</span>
                      <span className={styles.metaTag}>{e.meta}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="section-label">Certifications</p>
            <h2 className="section-title">What I've<br />studied.</h2>
            <div className={styles.certs}>
              {CERTS.map((c, i) => (
                <div key={i} className={styles.certCard}>
                  <span className={styles.certIcon}>🏅</span>
                  <div>
                    <p className={styles.certName}>{c.name}</p>
                    <p className={styles.certOrg}>{c.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
