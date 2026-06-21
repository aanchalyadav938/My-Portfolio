import React, { useRef, useEffect, useState } from 'react'
import styles from './Contact.module.css'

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

export default function Contact() {
  const [ref, visible] = useReveal()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Opens mailto — works on GitHub Pages without a backend
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.open(`mailto:anchalzmns@gmail.com?subject=${subject}&body=${body}`)
    setSent(true)
  }

  return (
    <section className="section" id="contact" ref={ref}>
      <div className="container">
        <div className={`${styles.inner} ${visible ? styles.visible : styles.hidden}`}>
          <div className={styles.left}>
            <p className="section-label">Contact</p>
            <h2 className={`section-title ${styles.noMb}`}>
              Let's work<br />together.
            </h2>
            <p className={styles.blurb}>
              I'm actively looking for frontend internship opportunities.
              If you have a role, project, or just want to chat — my inbox is open.
            </p>

            <div className={styles.links}>
              <a href="mailto:anchalzmns@gmail.com" className={styles.contactLink}>
                <span>✉️</span> anchalzmns@gmail.com
              </a>
              <a href="tel:+919411044114" className={styles.contactLink}>
                <span>📞</span> +91 9411044114
              </a>
              <a
                href="https://github.com/aanchalyadav"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLink}
              >
                <span>🐙</span> GitHub
              </a>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            {sent ? (
              <div className={styles.thankYou}>
                <span>🎉</span>
                <p>Your mail client should open now. Thanks for reaching out!</p>
              </div>
            ) : (
              <>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label}>Name</label>
                    <input
                      className={styles.input}
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}>Email</label>
                    <input
                      className={styles.input}
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      required
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Message</label>
                  <textarea
                    className={`${styles.input} ${styles.textarea}`}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the opportunity..."
                    required
                    rows={5}
                  />
                </div>
                <button type="submit" className={styles.submit}>
                  Send message →
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
