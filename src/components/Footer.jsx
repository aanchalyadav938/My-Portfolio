import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.copy}>
          © {new Date().getFullYear()} Aanchal Yadav — Built with ReactJS & ❤️
        </span>
        <div className={styles.links}>
          <a href="mailto:anchalzmns@gmail.com">Email</a>
          <a href="https://github.com/aanchalyadav" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="tel:+919411044114">Phone</a>
        </div>
      </div>
    </footer>
  )
}
