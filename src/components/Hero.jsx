import React, { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

export default function Hero() {
  const canvasRef = useRef(null)

  // Subtle dot-grid animation — the signature element
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    let w, h, dots

    const SPACING = 36
    const DOT_R  = 1.2
    const WAVE_SPEED = 0.0015
    const WAVE_AMP   = 0.65

    const resize = () => {
      w = canvas.width  = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
      dots = []
      for (let x = 0; x < w; x += SPACING)
        for (let y = 0; y < h; y += SPACING)
          dots.push({ x, y })
    }

    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      t += WAVE_SPEED
      dots.forEach(({ x, y }) => {
        const wave = Math.sin(x * 0.012 + y * 0.009 + t * 6) * WAVE_AMP
        const alpha = 0.08 + wave * 0.08
        ctx.beginPath()
        ctx.arc(x, y, DOT_R, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,107,107,${alpha})`
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className={styles.hero} id="hero">
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} />
          Available for frontend internships
        </p>

        <h1 className={styles.headline}>
          I build interfaces <br />
          <em>people enjoy using.</em>
        </h1>

        <p className={styles.sub}>
          Frontend developer & B.Tech CSE student crafting responsive,
          performant web apps with React.js, clean component architecture,
          and a strong eye for UI/UX.
        </p>

        <div className={styles.actions}>
          <a href="#projects" className={styles.btnPrimary}>
            See my work
          </a>
          <a href="#contact" className={styles.btnGhost}>
            Get in touch
          </a>
        </div>

        <div className={styles.stack}>
          {['ReactJS', 'Node.js', 'CSS3', 'Figma', 'MongoDB', 'Git'].map(t => (
            <span key={t} className={styles.tag}>{t}</span>
          ))}
        </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
