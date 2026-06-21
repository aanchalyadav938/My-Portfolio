import React, { useRef, useEffect, useState } from 'react'
import styles from './Projects.module.css'

function useReveal() {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(true); obs.disconnect() }
    }, { threshold: 0.08 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, v]
}

const PROJECTS = [
  {
    num: '01',
    title: 'Student Performance Analyzer',
    stack: ['ReactJS', 'Node.js', 'MongoDB', 'Figma'],
    color: '#6ee7b7',
    desc: [
      'Built a React analytics dashboard with interactive charts, role-based data views, and a clean component-driven architecture using hooks and Context API.',
      'Designed responsive UI layouts using CSS3 and Figma prototypes, ensuring consistent UX across desktop and mobile.',
      'Integrated REST APIs with Axios — loading states, error boundaries, and dynamic data rendering for real-time analytics views.',
    ],
    href: 'https://github.com/aanchalyadav',
  },
  {
    num: '02',
    title: 'Personal Portfolio Website',
    stack: ['ReactJS', 'Node.js', 'CSS3', 'GitHub Pages'],
    color: '#ff6b6b',
    desc: [
      'Designed and developed a fully responsive personal portfolio using ReactJS with reusable components, smooth animations, and a clean modern UI.',
      'Implemented mobile-first responsive layout with lazy loading, code splitting, and optimised asset delivery — deployed via GitHub Pages.',
    ],
    href: 'https://github.com/aanchalyadav',
  },
]

export default function Projects() {
  const [ref, visible] = useReveal()

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="container">
        <p className="section-label">Projects</p>
        <h2 className="section-title">Things I've built.</h2>

        <div className={styles.list}>
          {PROJECTS.map((p, i) => (
            <article
              key={p.num}
              className={styles.card}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(32px)',
                transitionDelay: `${i * 0.15}s`,
              }}
            >
              <div className={styles.numBlock} style={{ color: p.color }}>
                {p.num}
              </div>

              <div className={styles.body}>
                <div className={styles.top}>
                  <h3 className={styles.title}>{p.title}</h3>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ghLink}
                    aria-label="View on GitHub"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                </div>

                <div className={styles.tags}>
                  {p.stack.map(t => (
                    <span key={t} className={styles.tag} style={{ borderColor: `${p.color}33`, color: p.color }}>
                      {t}
                    </span>
                  ))}
                </div>

                <ul className={styles.bullets}>
                  {p.desc.map((d, di) => (
                    <li key={di}>{d}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
