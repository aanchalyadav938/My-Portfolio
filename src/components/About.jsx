import React, { useRef, useEffect, useState } from 'react'
import styles from './About.module.css'

function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

export default function About() {
  const [ref, visible] = useReveal()

  return (
    <section className="section" id="about" ref={ref}>
      <div className={`container ${styles.grid} ${visible ? styles.visible : ''}`}>
        <div className={styles.left}>
          <p className="section-label">About</p>
          <h2 className="section-title">
            Pixels, logic,<br />
            and clean code.
          </h2>
        </div>

        <div className={styles.right}>
          <p className={styles.bio}>
            I'm <strong>Aanchal Yadav</strong>, a B.Tech Computer Science student
            (4th year) at <em>HNB Garhwal University</em>, Delhi NCR. I specialise
            in building responsive, user-facing web applications with ReactJS —
            from interactive analytics dashboards to polished portfolio sites.
          </p>
          <p className={styles.bio}>
            My workflow blends component-driven React architecture with thoughtful
            Figma prototyping, REST API integration, and mobile-first CSS. I care
            deeply about performance — lazy loading, code splitting, and smooth
            animations that don't compromise speed.
          </p>

          <div className={styles.chips}>
            <span className={styles.chip}>📍 Delhi NCR</span>
            <span className={styles.chip}>🎓 B.Tech CSE · 4th Year</span>
            <span className={styles.chip}>✉️ anchalzmns@gmail.com</span>
            <span className={styles.chip}>📞 9411044114</span>
          </div>

          <a href="mailto:anchalzmns@gmail.com" className={styles.resumeBtn}>
            Download Resume ↗
          </a>
        </div>
      </div>
    </section>
  )
}
